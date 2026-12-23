import { Platform } from 'react-native';
import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

import { getTodayWeatherWidgetData } from '@/lib/weather-widget-data';

const WEATHER_WIDGET_TASK = 'heartopia-weather-widget-refresh';

async function refreshWeatherWidget() {
  const { default: WeatherWidget } = await import('../../widgets/WeatherWidget');
  const data = await getTodayWeatherWidgetData();
  WeatherWidget.updateSnapshot(data);
}

// Alleen op native registreren — op web bestaat de widget niet en heeft
// expo-task-manager geen taken om uit te voeren.
if (Platform.OS !== 'web') {
  TaskManager.defineTask(WEATHER_WIDGET_TASK, async () => {
    try {
      await refreshWeatherWidget();
      return BackgroundTask.BackgroundTaskResult.Success;
    } catch {
      return BackgroundTask.BackgroundTaskResult.Failed;
    }
  });
}

/**
 * Ververst de weer-widget meteen bij het openen van de app, en registreert
 * de achtergrondtaak die dat daarna ook periodiek (best-effort, zie
 * expo-background-task) blijft doen zonder dat de app open hoeft te staan.
 */
export async function initializeWeatherWidgetIfNeeded() {
  if (Platform.OS === 'web') return;
  await refreshWeatherWidget().catch(() => {});
  await BackgroundTask.registerTaskAsync(WEATHER_WIDGET_TASK, { minimumInterval: 60 }).catch(() => {});
}

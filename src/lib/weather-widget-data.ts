import AsyncStorage from '@react-native-async-storage/async-storage';

import { EMOJI, LABELS } from '@/data/week-forecast';
import type { Language } from '@/hooks/use-language';
import { SERVERS } from '@/hooks/use-server';
import { currentCalendarDateKey } from '@/lib/reset-schedule';
import type { RemoteContentPayload, WeekForecastKind } from '@/lib/remote-content';

const REMOTE_CONTENT_CACHE_KEY = 'heartopia:remote-content:cache';
const SERVER_STORAGE_KEY = 'heartopia:server';
const LANGUAGE_STORAGE_KEY = 'heartopia:language';

export interface WeatherWidgetData {
  emoji: string;
  label: string;
}

const UNKNOWN: WeatherWidgetData = { emoji: '❔', label: LABELS.nl.normal };

/**
 * Leest dezelfde servertijd-/taalvoorkeur en gecachte remote content die de
 * app zelf ook gebruikt (zie useServer/useLanguage/useRemoteContent), maar
 * zonder React-hooks — dit draait ook vanuit de achtergrondtaak die de
 * widget ververst, los van een gemount scherm.
 */
export async function getTodayWeatherWidgetData(): Promise<WeatherWidgetData> {
  try {
    const [rawPayload, serverId, storedLanguage] = await Promise.all([
      AsyncStorage.getItem(REMOTE_CONTENT_CACHE_KEY),
      AsyncStorage.getItem(SERVER_STORAGE_KEY),
      AsyncStorage.getItem(LANGUAGE_STORAGE_KEY),
    ]);
    if (!rawPayload) return UNKNOWN;

    const payload = JSON.parse(rawPayload) as RemoteContentPayload;
    const offsetHours = SERVERS.find((s) => s.id === serverId)?.offsetHours ?? SERVERS[0].offsetHours;
    const language = (storedLanguage as Language | null) ?? 'nl';
    const today = currentCalendarDateKey(offsetHours);

    const entry = payload.weekForecast?.find((day) => day.date === today);
    const firstKind = entry?.kinds[0];
    const kind: WeekForecastKind = firstKind == null ? 'normal' : typeof firstKind === 'string' ? firstKind : firstKind.kind;

    return {
      emoji: EMOJI[kind] ?? UNKNOWN.emoji,
      label: LABELS[language]?.[kind] ?? LABELS.nl[kind],
    };
  } catch {
    return UNKNOWN;
  }
}

import { Column, Text } from '@expo/ui';
import { createWidget } from 'expo-widgets';

interface WeatherWidgetProps {
  emoji: string;
  label: string;
}

function WeatherWidgetLayout(props: WeatherWidgetProps) {
  'widget';
  return (
    <Column
      alignment="center"
      spacing={6}
      style={{ width: '100%', height: '100%', padding: 12, backgroundColor: '#1f2937' }}
    >
      <Text textStyle={{ fontSize: 32 }}>{props.emoji}</Text>
      <Text textStyle={{ fontSize: 13, fontWeight: '600', color: '#ffffff', textAlign: 'center' }} numberOfLines={2}>
        {props.label}
      </Text>
    </Column>
  );
}

export default createWidget('WeatherWidget', WeatherWidgetLayout, {
  emoji: '❔',
  label: 'Niks bijzonders',
});

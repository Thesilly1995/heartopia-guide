import { StyleSheet, Text, TextInput, View } from 'react-native';

import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { Language } from '@/hooks/use-language';

const LABEL = {
  nl: 'Jouw niveau',
  en: 'Your level',
  es: 'Tu nivel',
  pt: 'Seu nível',
  fr: 'Ton niveau',
  de: 'Dein Level',
} as const;

export function HobbyLevelBox({
  language,
  value,
  max,
  onChange,
  variant = 'header',
}: {
  language: Language;
  value: string;
  max: number;
  onChange: (value: string) => void;
  /** 'header' = op een gradient-header (witte tekst), 'card' = los op de gewone kaartachtergrond. */
  variant?: 'header' | 'card';
}) {
  const colors = useHeartopiaColors();
  const styles = makeStyles(colors);
  const onCard = variant === 'card';
  return (
    <View style={[styles.row, onCard && styles.rowCard]}>
      <Text style={[styles.label, onCard && styles.labelCard]}>
        {LABEL[language]} <Text style={[styles.max, onCard && styles.maxCard]}>(max {max})</Text>
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        keyboardType="number-pad"
        maxLength={2}
        style={[styles.input, onCard && styles.inputCard]}
      />
    </View>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'rgba(255,255,255,0.15)',
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginTop: 10,
    },
    rowCard: { backgroundColor: c.card, borderWidth: 1, borderColor: c.line, marginTop: 0, marginBottom: 10 },
    label: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
    labelCard: { color: c.forest },
    max: { fontSize: 11, fontWeight: '400', opacity: 0.85 },
    maxCard: { color: c.forestSoft },
    input: {
      width: 40,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '700',
      // Altijd donker, want deze doos blijft altijd wit (op de gradient-header) — los van
      // het thema. `c.forest` zou in dark mode bijna wit worden, onleesbaar op wit (zie inputCard
      // voor de wél thema-reactieve kaartvariant, waar tekst en achtergrond samen meeveranderen).
      color: '#2B4739',
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      paddingVertical: 4,
    },
    inputCard: { backgroundColor: c.surfaceSoft, color: c.forest },
  });
}

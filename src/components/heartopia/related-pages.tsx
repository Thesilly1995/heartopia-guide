import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { Language } from '@/hooks/use-language';

const SECTION_LABEL = {
  nl: 'Ontdek ook',
  en: 'Also check out',
  es: 'Descubre también',
  pt: 'Descubra também',
  fr: 'Découvre aussi',
  de: 'Entdecke auch',
} as const;

export interface RelatedLink {
  href: string;
  icon: string;
  label: string;
}

/** Kleine "Ontdek ook"-voettekst met 2-3 links naar verwante pagina's — helpt gebruikers browsen en geeft zoekmachines interne links tussen contentpagina's. */
export function RelatedPages({ language, links }: { language: Language; links: RelatedLink[] }) {
  const colors = useHeartopiaColors();
  const styles = makeStyles(colors);
  if (links.length === 0) return null;
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{SECTION_LABEL[language]}</Text>
      <View style={styles.row}>
        {links.map((link) => (
          <Link key={link.href} href={link.href as never} asChild>
            <Pressable style={styles.chip}>
              <Text style={styles.chipText}>
                {link.icon} {link.label}
              </Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    container: { marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: c.line },
    heading: { fontSize: 12, fontWeight: '700', color: c.forestSoft, marginBottom: 8 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 999,
      backgroundColor: c.surfaceSoft,
      borderWidth: 1,
      borderColor: c.line,
    },
    chipText: { fontSize: 12, fontWeight: '700', color: c.forest },
  });
}

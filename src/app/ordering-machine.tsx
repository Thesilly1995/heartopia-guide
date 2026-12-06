import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { useLanguage } from '@/hooks/use-language';

const STRINGS = {
  nl: {
    title: 'Ordering Machine',
    comingSoonTitle: 'Komt binnenkort',
    comingSoonText: 'We vernieuwen deze pagina — straks zie je hier alleen item-namen, zonder spelafbeeldingen. Kom binnenkort terug!',
  },
  en: {
    title: 'Ordering Machine',
    comingSoonTitle: 'Coming soon',
    comingSoonText: "We're updating this page — soon you'll see item names only here, without game images. Check back soon!",
  },
  es: {
    title: 'Ordering Machine',
    comingSoonTitle: 'Próximamente',
    comingSoonText: 'Estamos actualizando esta página — pronto solo verás los nombres de los artículos, sin imágenes del juego. ¡Vuelve pronto!',
  },
  pt: {
    title: 'Ordering Machine',
    comingSoonTitle: 'Em breve',
    comingSoonText: 'Estamos atualizando esta página — em breve você verá apenas os nomes dos itens, sem imagens do jogo. Volte em breve!',
  },
  fr: {
    title: 'Ordering Machine',
    comingSoonTitle: 'Bientôt disponible',
    comingSoonText: "Nous mettons à jour cette page — bientôt tu ne verras que les noms des articles, sans images du jeu. Reviens bientôt !",
  },
  de: {
    title: 'Ordering Machine',
    comingSoonTitle: 'Demnächst verfügbar',
    comingSoonText: 'Wir aktualisieren diese Seite — bald siehst du hier nur noch Artikelnamen, ohne Spielbilder. Schau bald wieder vorbei!',
  },
} as const;

export default function OrderingMachineScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/ordering-machine" title="Ordering Machine" description="De Ordering Machine bij Doris in Heartopia: alle meubels en hun prijs." />
      <ScreenHeader gradient={[colors.sky, colors.coral]} icon="🎫" title={s.title} />
      <View style={styles.comingSoonWrap}>
        <Text style={styles.comingSoonEmoji}>🚧</Text>
        <Text style={styles.comingSoonTitle}>{s.comingSoonTitle}</Text>
        <Text style={styles.comingSoonText}>{s.comingSoonText}</Text>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    comingSoonWrap: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 32,
      gap: 10,
    },
    comingSoonEmoji: { fontSize: 48, marginBottom: 6 },
    comingSoonTitle: { fontSize: 20, fontWeight: '800', color: c.forest, textAlign: 'center' },
    comingSoonText: { fontSize: 14, color: c.forestSoft, textAlign: 'center', lineHeight: 20 },
  });
}

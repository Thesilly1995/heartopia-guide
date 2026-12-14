import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DisclaimerBox } from '@/components/heartopia/disclaimer-box';
import { PremiumCrownIcon } from '@/components/heartopia/premium-crown-icon';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { useBadges } from '@/data/badges';
import { useLanguage } from '@/hooks/use-language';
import { usePremium } from '@/hooks/use-premium';

const STORAGE_KEY = 'heartopia:badges:behaald';

const STRINGS = {
  nl: {
    title: 'Badges',
    subtitle: 'Prestaties (D.G. Level 15+)',
    disclaimer:
      "60+ badges op naam, met tips hoe je ze behaalt (Premium). Tik op een badge om 'm als behaald af te vinken. Er zijn nog een aantal volledig verborgen badges die niet in deze lijst staan (nog geen naam bekend).",
    hiddenDivider: '🔒 Verborgen Prestaties',
    premiumOnly: 'Alleen voor Premium-leden',
  },
  en: {
    title: 'Badges',
    subtitle: 'Achievements (D.G. Level 15+)',
    disclaimer:
      "60+ named badges, with tips on how to earn them (Premium). Tap a badge to check it off as earned. There are still some fully hidden badges not in this list (name not yet known).",
    hiddenDivider: '🔒 Hidden Achievements',
    premiumOnly: 'Premium members only',
  },
  es: {
    title: 'Insignias',
    subtitle: 'Logros (D.G. Nivel 15+)',
    disclaimer:
      '60+ insignias con nombre, con consejos de cómo conseguirlas (Premium). Toca una insignia para marcarla como conseguida. Todavía hay algunas insignias completamente ocultas que no están en esta lista (nombre aún desconocido).',
    hiddenDivider: '🔒 Logros Ocultos',
    premiumOnly: 'Solo para miembros Premium',
  },
  pt: {
    title: 'Emblemas',
    subtitle: 'Conquistas (D.G. Nível 15+)',
    disclaimer:
      '60+ emblemas com nome, com dicas de como conquistá-los (Premium). Toque em um emblema para marcá-lo como conquistado. Ainda existem alguns emblemas totalmente ocultos que não estão nesta lista (nome ainda desconhecido).',
    hiddenDivider: '🔒 Conquistas Ocultas',
    premiumOnly: 'Somente para membros Premium',
  },
  fr: {
    title: 'Badges',
    subtitle: 'Succès (D.G. Niveau 15+)',
    disclaimer:
      "60+ badges nommés, avec des astuces pour les obtenir (Premium). Touche un badge pour le marquer comme obtenu. Il reste encore quelques badges entièrement cachés qui ne sont pas dans cette liste (nom pas encore connu).",
    hiddenDivider: '🔒 Succès Cachés',
    premiumOnly: 'Réservé aux membres Premium',
  },
  de: {
    title: 'Badges',
    subtitle: 'Erfolge (D.G. Level 15+)',
    disclaimer:
      '60+ benannte Badges, mit Tipps, wie du sie erreichst (Premium). Tippe auf ein Badge, um es als erreicht abzuhaken. Es gibt noch ein paar komplett versteckte Badges, die nicht in dieser Liste stehen (Name noch unbekannt).',
    hiddenDivider: '🔒 Versteckte Erfolge',
    premiumOnly: 'Nur für Premium-Mitglieder',
  },
} as const;

export default function BadgesScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];
  const BADGES = useBadges();
  const { premium } = usePremium();
  const [earned, setEarned] = useState<Record<string, boolean>>({});

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        setEarned(raw ? JSON.parse(raw) : {});
      } catch {
        setEarned({});
      }
    })();
  }, []);

  const toggle = async (name: string) => {
    const updated = { ...earned, [name]: !earned[name] };
    setEarned(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const visible = BADGES.filter((b) => !b.hidden);
  const hidden = BADGES.filter((b) => b.hidden);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/badges" title="Badges" description="Alle prestaties (badges) in Heartopia en hoe je ze behaalt." />
      <ScreenHeader gradient={['#FFD166', '#E8A24F']} icon="🏅" title={s.title} subtitle={s.subtitle} />
      <FlatList
        data={[...visible, { name: '__divider__', emoji: '', hidden: true, howTo: null }, ...hidden]}
        keyExtractor={(item, i) => `${item.name}-${i}`}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={{ marginBottom: 10 }}>
            <DisclaimerBox text={s.disclaimer} />
          </View>
        }
        renderItem={({ item: badge }) => {
          if (badge.name === '__divider__') {
            return (
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>{s.hiddenDivider}</Text>
                <View style={styles.dividerLine} />
              </View>
            );
          }
          const isEarned = earned[badge.name];
          return (
            <Pressable
              style={[styles.card, badge.hidden && styles.cardHidden]}
              onPress={() => toggle(badge.name)}>
              <View style={[styles.checkbox, isEarned && styles.checkboxChecked]}>
                {isEarned && <Text style={styles.checkboxMark}>✓</Text>}
              </View>
              <View style={styles.textCol}>
                <Text style={[styles.name, isEarned && styles.nameEarned]}>
                  {badge.emoji ? `${badge.emoji} ` : ''}
                  {badge.name}
                </Text>
                {badge.howTo &&
                  (premium ? (
                    <Text style={styles.howTo}>{badge.howTo}</Text>
                  ) : (
                    <View style={styles.howToLockedRow}>
                      <PremiumCrownIcon size={11} />
                      <Text style={styles.howToLocked}>{s.premiumOnly}</Text>
                    </View>
                  ))}
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    listContent: { padding: 16, gap: 10 },
    card: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.line, padding: 12, marginBottom: 10 },
    cardHidden: { backgroundColor: c.disclaimerBg, borderColor: c.disclaimerBorder },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: c.line,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
    checkboxChecked: { backgroundColor: '#FFD166', borderColor: '#E8A24F' },
    checkboxMark: { fontSize: 14, fontWeight: '900', color: c.forest },
    textCol: { flex: 1, gap: 2 },
    name: { fontSize: 14, fontWeight: '700', color: c.forest },
    nameEarned: { textDecorationLine: 'line-through' },
    howTo: { fontSize: 12, color: c.forestSoft, lineHeight: 16, marginTop: 2 },
    howToLockedRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
    howToLocked: { fontSize: 11, fontWeight: '700', color: c.forestSoft },
    dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 10, marginBottom: -2 },
    dividerLine: { flex: 1, height: 1, backgroundColor: c.line },
    dividerText: { fontSize: 12, fontWeight: '700', color: c.forestSoft },
  });
}

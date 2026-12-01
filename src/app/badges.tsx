import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DisclaimerBox } from '@/components/heartopia/disclaimer-box';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { ZoomableImage } from '@/components/heartopia/zoomable-image';
import { BADGE_DETAIL_IMAGE_MAP } from '@/constants/badge-detail-images';
import { BADGE_ICON_MAP } from '@/constants/badge-icons';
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
      '60+ badges, gebaseerd op een screenshot van jouw eigen Achievement-overzicht. Tik op het icoon om een badge als behaald te markeren, of gebruik de teller om voortgang bij te houden. Er zijn nog een aantal volledig verborgen badges die niet in deze lijst staan (nog geen naam bekend).',
    hiddenDivider: '🔒 Verborgen Prestaties',
    premiumOnly: 'Alleen voor Premium-leden',
    viewDetails: '📷 Bekijk details',
  },
  en: {
    title: 'Badges',
    subtitle: 'Achievements (D.G. Level 15+)',
    disclaimer:
      "60+ badges, based on a screenshot of your own Achievement overview. Tap the icon to mark a badge as earned, or use the counter to track progress. There are still some fully hidden badges not in this list (name not yet known).",
    hiddenDivider: '🔒 Hidden Achievements',
    premiumOnly: 'Premium members only',
    viewDetails: '📷 View details',
  },
  es: {
    title: 'Insignias',
    subtitle: 'Logros (D.G. Nivel 15+)',
    disclaimer:
      '60+ insignias, basadas en una captura de pantalla de tu propio resumen de Logros. Toca el ícono para marcar una insignia como conseguida, o usa el contador para llevar el progreso. Todavía hay algunas insignias completamente ocultas que no están en esta lista (nombre aún desconocido).',
    hiddenDivider: '🔒 Logros Ocultos',
    premiumOnly: 'Solo para miembros Premium',
    viewDetails: '📷 Ver detalles',
  },
  pt: {
    title: 'Emblemas',
    subtitle: 'Conquistas (D.G. Nível 15+)',
    disclaimer:
      '60+ emblemas, baseados em uma captura de tela do seu próprio resumo de Conquistas. Toque no ícone para marcar um emblema como conquistado, ou use o contador para acompanhar o progresso. Ainda existem alguns emblemas totalmente ocultos que não estão nesta lista (nome ainda desconhecido).',
    hiddenDivider: '🔒 Conquistas Ocultas',
    premiumOnly: 'Somente para membros Premium',
    viewDetails: '📷 Ver detalhes',
  },
  fr: {
    title: 'Badges',
    subtitle: 'Succès (D.G. Niveau 15+)',
    disclaimer:
      "60+ badges, basés sur une capture d'écran de ton propre aperçu des Succès. Touche l'icône pour marquer un badge comme obtenu, ou utilise le compteur pour suivre ta progression. Il reste encore quelques badges entièrement cachés qui ne sont pas dans cette liste (nom pas encore connu).",
    hiddenDivider: '🔒 Succès Cachés',
    premiumOnly: 'Réservé aux membres Premium',
    viewDetails: '📷 Voir les détails',
  },
  de: {
    title: 'Badges',
    subtitle: 'Erfolge (D.G. Level 15+)',
    disclaimer:
      '60+ Badges, basierend auf einem Screenshot deiner eigenen Erfolgs-Übersicht. Tippe auf das Icon, um ein Badge als erreicht zu markieren, oder nutze den Zähler, um deinen Fortschritt zu verfolgen. Es gibt noch ein paar komplett versteckte Badges, die nicht in dieser Liste stehen (Name noch unbekannt).',
    hiddenDivider: '🔒 Versteckte Erfolge',
    premiumOnly: 'Nur für Premium-Mitglieder',
    viewDetails: '📷 Details ansehen',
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
  const hidden = BADGES.filter((b) => b.hidden).sort((a, b) => (a.iconKey ? 0 : 1) - (b.iconKey ? 0 : 1));

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/badges" title="Badges" description="Alle prestaties (badges) in Heartopia en hoe je ze behaalt." />
      <ScreenHeader gradient={['#FFD166', '#E8A24F']} icon="🏅" title={s.title} subtitle={s.subtitle} />
      <FlatList
        data={[...visible, { name: '__divider__', emoji: '', hidden: true, iconKey: null, howTo: null, detailImageKey: null }, ...hidden]}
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
          const iconSource = badge.iconKey ? BADGE_ICON_MAP[badge.iconKey] : null;
          const detailImage = badge.detailImageKey ? BADGE_DETAIL_IMAGE_MAP[badge.detailImageKey] : null;
          return (
            <Pressable
              style={[styles.card, badge.hidden && styles.cardHidden]}
              onPress={() => toggle(badge.name)}>
              <View style={styles.emojiBadge}>
                {iconSource ? (
                  <Image source={iconSource} style={[styles.icon, !isEarned && styles.iconDimmed]} contentFit="contain" />
                ) : (
                  <Text style={styles.emoji}>{badge.emoji}</Text>
                )}
                {isEarned && (
                  <View style={styles.earnedOverlay}>
                    <Text style={styles.earnedCheck}>✓</Text>
                  </View>
                )}
              </View>
              <View style={styles.textCol}>
                <Text style={[styles.name, isEarned && styles.nameEarned]} numberOfLines={2}>
                  {badge.name}
                </Text>
                {badge.howTo &&
                  (premium ? (
                    <Text style={styles.howTo} numberOfLines={3}>
                      {badge.howTo}
                    </Text>
                  ) : (
                    <Text style={styles.howToLocked}>👑 {s.premiumOnly}</Text>
                  ))}
                {premium && detailImage && (
                  <ZoomableImage
                    source={detailImage.source}
                    aspectRatio={detailImage.aspectRatio}
                    trigger={
                      <View style={styles.detailButton}>
                        <Text style={styles.detailButtonText}>{s.viewDetails}</Text>
                      </View>
                    }
                  />
                )}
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
    card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.line, padding: 12, marginBottom: 10 },
    cardHidden: { backgroundColor: c.disclaimerBg, borderColor: c.disclaimerBorder },
    emojiBadge: { width: 52, height: 60, borderRadius: 10, backgroundColor: c.iconBg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
    emoji: { fontSize: 20 },
    icon: { width: '100%', height: '100%' },
    iconDimmed: { opacity: 0.55 },
    earnedOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255,209,102,0.55)', alignItems: 'center', justifyContent: 'center' },
    earnedCheck: { fontSize: 16, fontWeight: '700', color: c.forest },
    textCol: { flex: 1, gap: 2 },
    name: { fontSize: 14, color: c.forest },
    nameEarned: { textDecorationLine: 'line-through' },
    howTo: { fontSize: 11, color: c.forestSoft, lineHeight: 15 },
    howToLocked: { fontSize: 11, fontWeight: '700', color: c.forestSoft },
    detailButton: { alignSelf: 'flex-start', marginTop: 4, backgroundColor: c.chipBg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
    detailButtonText: { fontSize: 10, fontWeight: '700', color: c.skyDark },
    dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 10, marginBottom: -2 },
    dividerLine: { flex: 1, height: 1, backgroundColor: c.line },
    dividerText: { fontSize: 12, fontWeight: '700', color: c.forestSoft },
  });
}

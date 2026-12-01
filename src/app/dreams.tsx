import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DisclaimerBox } from '@/components/heartopia/disclaimer-box';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { DreamCategoryKey, DreamGoal, useDreamCategories } from '@/data/dreams';
import { useLanguage } from '@/hooks/use-language';

const STORAGE_KEY = 'heartopia:dreams:behaald';
const SCORE_STORAGE_KEY = 'heartopia:dreams:score';
const SCORE_STEP = 1;
const SCORE_HOLD_DELAY_MS = 400;
const SCORE_HOLD_INTERVAL_MS = 30;

const STRINGS = {
  nl: {
    title: 'Dreams',
    disclaimer:
      'Dream Goals per Dream, aangeleverd via de in-game Dream Log. Tik op een doel om het af te vinken. De punten tot aan het maximum die hier niet in de lijst staan, haal je door simpelweg door te spelen.',
    scoreLabel: (score: number, max: number) => `🎈 ${score} / ${max}`,
    scoreHint: 'Stel je huidige score in met de pijltjes (ingedrukt houden voor sneller tellen).',
    challengeNote: 'Deze doelen geven geen punten, maar ontgrendelen nieuwe skating moves.',
  },
  en: {
    title: 'Dreams',
    disclaimer:
      'Dream Goals per Dream, provided via the in-game Dream Log. Tap a goal to check it off. The points up to the max that aren\'t listed here come from simply playing.',
    scoreLabel: (score: number, max: number) => `🎈 ${score} / ${max}`,
    scoreHint: 'Set your current score with the arrows (hold to count faster).',
    challengeNote: 'These goals give no points, but unlock new skating moves.',
  },
  es: {
    title: 'Dreams',
    disclaimer:
      'Dream Goals por Dream, obtenidos del Dream Log del juego. Toca un objetivo para marcarlo. Los puntos hasta el máximo que no están en esta lista se consiguen simplemente jugando.',
    scoreLabel: (score: number, max: number) => `🎈 ${score} / ${max}`,
    scoreHint: 'Ajusta tu puntuación actual con las flechas (mantén pulsado para contar más rápido).',
    challengeNote: 'Estos objetivos no dan puntos, pero desbloquean nuevos movimientos de patinaje.',
  },
  pt: {
    title: 'Dreams',
    disclaimer:
      'Dream Goals por Dream, obtidos do Dream Log do jogo. Toque em um objetivo para marcá-lo. Os pontos até o máximo que não estão nesta lista vêm simplesmente de jogar.',
    scoreLabel: (score: number, max: number) => `🎈 ${score} / ${max}`,
    scoreHint: 'Ajuste sua pontuação atual com as setas (segure para contar mais rápido).',
    challengeNote: 'Esses objetivos não dão pontos, mas desbloqueiam novos movimentos de patinação.',
  },
  fr: {
    title: 'Dreams',
    disclaimer:
      "Dream Goals par Dream, fournis via le Dream Log du jeu. Touche un objectif pour le cocher. Les points jusqu'au maximum qui ne sont pas listés ici s'obtiennent simplement en jouant.",
    scoreLabel: (score: number, max: number) => `🎈 ${score} / ${max}`,
    scoreHint: 'Règle ton score actuel avec les flèches (maintiens appuyé pour compter plus vite).',
    challengeNote: 'Ces objectifs ne donnent pas de points, mais débloquent de nouveaux mouvements de patinage.',
  },
  de: {
    title: 'Dreams',
    disclaimer:
      'Dream Goals pro Dream, aus dem Dream Log im Spiel. Tippe auf ein Ziel, um es abzuhaken. Die Punkte bis zum Maximum, die hier nicht aufgeführt sind, bekommst du einfach durchs Spielen.',
    scoreLabel: (score: number, max: number) => `🎈 ${score} / ${max}`,
    scoreHint: 'Stelle deinen aktuellen Score mit den Pfeilen ein (gedrückt halten für schnelleres Zählen).',
    challengeNote: 'Diese Ziele geben keine Punkte, schalten aber neue Eislauf-Moves frei.',
  },
} as const;

export default function DreamsScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];
  const categories = useDreamCategories();
  const [category, setCategory] = useState<DreamCategoryKey>(categories[0].key);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [scores, setScores] = useState<Partial<Record<DreamCategoryKey, number>>>({});
  const holdTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        setDone(raw ? JSON.parse(raw) : {});
      } catch {
        setDone({});
      }
    })();
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SCORE_STORAGE_KEY);
        setScores(raw ? JSON.parse(raw) : {});
      } catch {
        setScores({});
      }
    })();
  }, []);

  useEffect(() => {
    return () => {
      if (holdTimeout.current) clearTimeout(holdTimeout.current);
      if (holdInterval.current) clearInterval(holdInterval.current);
    };
  }, []);

  const toggle = async (key: string) => {
    const updated = { ...done, [key]: !done[key] };
    setDone(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const active = categories.find((c) => c.key === category) ?? categories[0];
  const currentScore = scores[active.key] ?? 0;

  const adjustScore = (delta: number) => {
    setScores((prev) => {
      const next = Math.max(0, Math.min(active.maxScore, (prev[active.key] ?? 0) + delta));
      const updated = { ...prev, [active.key]: next };
      AsyncStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  };

  const stopHold = () => {
    if (holdTimeout.current) {
      clearTimeout(holdTimeout.current);
      holdTimeout.current = null;
    }
    if (holdInterval.current) {
      clearInterval(holdInterval.current);
      holdInterval.current = null;
    }
  };

  const startHold = (delta: number) => {
    adjustScore(delta);
    holdTimeout.current = setTimeout(() => {
      holdInterval.current = setInterval(() => adjustScore(delta), SCORE_HOLD_INTERVAL_MS);
    }, SCORE_HOLD_DELAY_MS);
  };

  const renderGoal = (goal: DreamGoal) => {
    const isDone = !!done[goal.key];
    return (
      <Pressable key={goal.key} style={styles.goalRow} onPress={() => toggle(goal.key)}>
        <View style={[styles.checkCircle, isDone && styles.checkCircleDone]}>
          {isDone && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={[styles.goalText, isDone && styles.goalTextDone]}>{goal.text}</Text>
        {goal.points != null && <Text style={styles.pointsBadge}>🎈 {goal.points}</Text>}
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/dreams" title="Dreams" description="Alle Dream-categorieën in Heartopia met hun doelen en puntenoverzicht: Puzzle, Writing, Music en meer." />
      <ScreenHeader
        gradient={[colors.sky, colors.coral]}
        icon="🎈"
        title={s.title}
        tabs={categories.map((c) => ({ key: c.key, label: `${c.emoji} ${c.name}` }))}
        activeTab={category}
        onTabChange={(key) => setCategory(key as DreamCategoryKey)}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.scoreCard}>
          <Pressable
            style={styles.scoreButton}
            hitSlop={8}
            onPressIn={() => startHold(-SCORE_STEP)}
            onPressOut={stopHold}>
            <Text style={styles.scoreButtonText}>−</Text>
          </Pressable>
          <Text style={styles.scoreText}>{s.scoreLabel(currentScore, active.maxScore)}</Text>
          <Pressable
            style={styles.scoreButton}
            hitSlop={8}
            onPressIn={() => startHold(SCORE_STEP)}
            onPressOut={stopHold}>
            <Text style={styles.scoreButtonText}>+</Text>
          </Pressable>
        </View>
        <Text style={styles.scoreHint}>{s.scoreHint}</Text>
        <DisclaimerBox text={s.disclaimer} />
        {active.sections.map((section, i) => {
          const hasPoints = section.goals.some((g) => g.points != null);
          return (
            <View key={`${active.key}-${section.label ?? 'main'}-${i}`} style={styles.section}>
              {section.label && (
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>{section.label}</Text>
                </View>
              )}
              {!hasPoints && <Text style={styles.challengeNote}>{s.challengeNote}</Text>}
              <View style={styles.goalsList}>{section.goals.map(renderGoal)}</View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    scrollContent: { padding: 16, paddingBottom: 40, gap: 14 },
    scoreCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 18,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.line,
      borderRadius: 16,
      paddingVertical: 14,
    },
    scoreButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: c.surfaceSoft,
      borderWidth: 1,
      borderColor: c.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scoreButtonText: { fontSize: 20, fontWeight: '900', color: c.forest },
    scoreText: { fontSize: 20, fontWeight: '800', color: c.forest, minWidth: 140, textAlign: 'center' },
    scoreHint: { fontSize: 11, color: c.forestSoft, textAlign: 'center', marginTop: -6 },
    section: { gap: 8 },
    sectionHeader: {
      backgroundColor: c.surfaceSoft,
      borderWidth: 1,
      borderColor: c.line,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 10,
    },
    sectionTitle: { fontSize: 15, fontWeight: '800', color: c.forest },
    challengeNote: { fontSize: 11, fontStyle: 'italic', color: c.forestSoft, paddingHorizontal: 2 },
    goalsList: { gap: 8 },
    goalRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.line,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
    },
    checkCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: c.line,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkCircleDone: { backgroundColor: c.coral, borderColor: c.coral },
    checkMark: { fontSize: 12, fontWeight: '900', color: '#FFFFFF' },
    goalText: { flex: 1, fontSize: 13, color: c.forest },
    goalTextDone: { textDecorationLine: 'line-through', color: c.forestSoft },
    pointsBadge: { fontSize: 11, fontWeight: '700', color: c.forestSoft },
  });
}

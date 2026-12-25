import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DisclaimerBox } from '@/components/heartopia/disclaimer-box';
import { PremiumLockedView } from '@/components/heartopia/premium-locked';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { ZoomableImage } from '@/components/heartopia/zoomable-image';
import { COLORS, ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { useNextEventName, useNextEventPrepImage, useNextEventRecipes, useNextEventStartDate } from '@/data/next-event-recipes';
import { useLanguage } from '@/hooks/use-language';
import { usePremium } from '@/hooks/use-premium';

/**
 * Voorbereidings-/ingrediëntenafbeeldingen voor "Volgend Event", per sleutel
 * (zie `nextEventPrepImage` in remote-content.json). Nieuwe afbeelding
 * toevoegen = bestand hier bundelen + 1 regel in deze map, geen verdere
 * code-aanpassing nodig om 'm aan/uit te zetten per event.
 */
const PREP_IMAGES: Record<string, { source: number; aspectRatio: number }> = {
  'night-of-divination': { source: require('@/assets/images/events/night-of-divination-prep.jpg'), aspectRatio: 928 / 1152 },
  'eerie-eve': { source: require('@/assets/images/events/eerie-eve-recipes.jpg'), aspectRatio: 896 / 1200 },
  'mlp-friendship-journey': { source: require('@/assets/images/events/my-little-pony-friendship-journey-prep.jpg'), aspectRatio: 912 / 1168 },
  'christmas-2026': { source: require('@/assets/images/events/christmas-2026-possible-ingredients.jpg'), aspectRatio: 896 / 1200 },
};

const STRINGS = {
  nl: {
    title: 'Volgend Event',
    subtitle: 'Alvast verzamelen voor het volgende event',
    startsOn: (date: string) => `Begint ${date}`,
    lockedText:
      'Zodra bekend is welke gerechten in het volgende event komen, zie je hier vast welke crops en ingrediënten je kunt gaan verzamelen.',
    disclaimer: 'Dit is ter voorbereiding op nieuwe recepten die gaan komen bij een aankomend event — je kunt ze nog niet koken, maar de ingrediënten alvast verzamelen helpt om er klaar voor te zijn.',
    empty: 'Niks bekend — zodra we weten welke gerechten eraan komen, zie je ze hier.',
    sideEventNote: 'Klein extra eventje naast het hoofdevent — vervangt dit niet.',
  },
  en: {
    title: 'Next Event',
    subtitle: 'Get a head start collecting for the next event',
    startsOn: (date: string) => `Starts ${date}`,
    lockedText: 'Once we know which recipes are coming in the next event, you will see here which crops and ingredients to start collecting.',
    disclaimer: 'This is to help you prepare for new recipes coming with an upcoming event — you cannot cook them yet, but collecting the ingredients in advance helps you be ready.',
    empty: 'Nothing known yet — once we know which recipes are coming, they will show up here.',
    sideEventNote: "Small extra event alongside the main event — it doesn't replace it.",
  },
  es: {
    title: 'Próximo Evento',
    subtitle: 'Adelántate recolectando para el próximo evento',
    startsOn: (date: string) => `Comienza el ${date}`,
    lockedText: 'En cuanto sepamos qué recetas llegarán en el próximo evento, verás aquí qué cultivos e ingredientes puedes ir recolectando.',
    disclaimer: 'Esto sirve para prepararte para nuevas recetas que llegarán con un próximo evento — todavía no puedes cocinarlas, pero recolectar los ingredientes de antemano te ayuda a estar preparado.',
    empty: 'Nada conocido todavía — en cuanto sepamos qué recetas llegarán, aparecerán aquí.',
    sideEventNote: 'Pequeño evento extra junto al evento principal — no lo sustituye.',
  },
  pt: {
    title: 'Próximo Evento',
    subtitle: 'Adiante-se coletando para o próximo evento',
    startsOn: (date: string) => `Começa em ${date}`,
    lockedText: 'Assim que soubermos quais receitas vêm no próximo evento, você verá aqui quais plantações e ingredientes pode começar a coletar.',
    disclaimer: 'Isso serve para você se preparar para novas receitas que virão com um próximo evento — você ainda não pode cozinhá-las, mas coletar os ingredientes com antecedência ajuda a ficar preparado.',
    empty: 'Nada conhecido ainda — assim que soubermos quais receitas vêm, elas aparecerão aqui.',
    sideEventNote: 'Pequeno evento extra ao lado do evento principal — não o substitui.',
  },
  fr: {
    title: 'Prochain Événement',
    subtitle: "Prends de l'avance en collectant pour le prochain événement",
    startsOn: (date: string) => `Commence le ${date}`,
    lockedText: "Dès que l'on saura quelles recettes arrivent dans le prochain événement, tu verras ici quelles cultures et quels ingrédients commencer à collecter.",
    disclaimer: "Ceci sert à te préparer pour de nouvelles recettes qui arriveront avec un prochain événement — tu ne peux pas encore les cuisiner, mais collecter les ingrédients à l'avance t'aide à être prêt.",
    empty: "Rien de connu pour l'instant — dès que l'on saura quelles recettes arrivent, elles apparaîtront ici.",
    sideEventNote: "Petit événement supplémentaire à côté de l'événement principal — il ne le remplace pas.",
  },
  de: {
    title: 'Nächstes Event',
    subtitle: 'Schon mal sammeln für das nächste Event',
    startsOn: (date: string) => `Beginnt am ${date}`,
    lockedText: 'Sobald bekannt ist, welche Rezepte im nächsten Event kommen, siehst du hier, welche Feldfrüchte und Zutaten du schon sammeln kannst.',
    disclaimer: 'Das dient zur Vorbereitung auf neue Rezepte, die mit einem kommenden Event dazukommen — du kannst sie noch nicht kochen, aber die Zutaten vorab zu sammeln hilft dir, bereit zu sein.',
    empty: 'Noch nichts bekannt — sobald wir wissen, welche Rezepte kommen, erscheinen sie hier.',
    sideEventNote: 'Kleines Extra-Event neben dem Hauptevent — ersetzt es nicht.',
  },
} as const;

export default function NextEventScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const { premium } = usePremium();
  const s = STRINGS[language];
  const recipes = useNextEventRecipes();
  const eventName = useNextEventName();
  const prepImageKey = useNextEventPrepImage();
  const prepImage = prepImageKey ? PREP_IMAGES[prepImageKey] : undefined;
  const startDate = useNextEventStartDate();
  const hasPrepContent = recipes.length > 0 || !!prepImage;

  const formattedStartDate = useMemo(() => {
    if (!startDate) return null;
    const locale = { nl: 'nl-NL', en: 'en-US', es: 'es-ES', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE' }[language];
    const options: Intl.DateTimeFormatOptions =
      language === 'en' || language === 'es' || language === 'pt' || language === 'fr' || language === 'de'
        ? { month: 'short', day: 'numeric', year: 'numeric' }
        : { day: 'numeric', month: 'long', year: 'numeric' };
    return new Intl.DateTimeFormat(locale, options).format(new Date(startDate));
  }, [startDate, language]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/volgend-event" title="Volgend Event" description="Alvast verzamelen voor het volgende Heartopia-event." />
      <ScreenHeader gradient={[COLORS.coral, COLORS.yellow]} icon="📅" title={s.title} subtitle={s.subtitle} />
      {premium ? (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.name}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.disclaimerWrap}>
              {eventName && (
                <View style={styles.sideEventBadge}>
                  <Text style={styles.sideEventName}>
                    {eventName === 'My Little Pony: Friendship Journey' ? '🦄' : '🎃'} {eventName}
                  </Text>
                  {eventName !== 'My Little Pony: Friendship Journey' && <Text style={styles.sideEventNote}>{s.sideEventNote}</Text>}
                </View>
              )}
              <DisclaimerBox text={s.disclaimer} />
              {formattedStartDate && <Text style={styles.startDateText}>{s.startsOn(formattedStartDate)}</Text>}
              {prepImage && <ZoomableImage source={prepImage.source} aspectRatio={prepImage.aspectRatio} />}
            </View>
          }
          ListEmptyComponent={hasPrepContent ? undefined : <Text style={styles.emptyText}>{s.empty}</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.emojiBadge}>
                  <Text style={styles.emoji}>{item.emoji}</Text>
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.name}
                </Text>
              </View>
              <View style={styles.ingredientRow}>
                {item.ingredients.map((ing) => (
                  <Text key={ing} style={styles.ingredientPill}>
                    {ing}
                  </Text>
                ))}
              </View>
            </View>
          )}
        />
      ) : (
        <PremiumLockedView text={s.lockedText} />
      )}
    </SafeAreaView>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    listContent: { padding: 16, gap: 10, flexGrow: 1 },
    disclaimerWrap: { marginBottom: 4, gap: 10 },
    sideEventBadge: { backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 14, padding: 12, gap: 4 },
    sideEventName: { fontSize: 16, fontWeight: '800', color: c.forest },
    sideEventNote: { fontSize: 11, color: c.forestSoft },
    emptyText: { fontSize: 13, color: c.forestSoft, textAlign: 'center', padding: 24, lineHeight: 19 },
    startDateText: { fontSize: 12, fontWeight: '700', color: c.forest, textAlign: 'center' },
    card: { backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.line, padding: 14, gap: 10 },
    topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    emojiBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: c.iconBg, alignItems: 'center', justifyContent: 'center' },
    emoji: { fontSize: 18 },
    cardTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: c.forest },
    ingredientRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    ingredientPill: { fontSize: 11, color: c.forestSoft, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  });
}

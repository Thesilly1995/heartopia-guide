import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DisclaimerBox } from '@/components/heartopia/disclaimer-box';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { StarRow } from '@/components/heartopia/star-row';
import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { useEventBirds } from '@/data/event-birds';
import { useEventFish } from '@/data/event-fish';
import { useEventInsects } from '@/data/event-insects';
import { useCurrentEventMeta } from '@/data/event-meta';
import { useEventRecipes } from '@/data/event-recipes';
import { Language, useLanguage } from '@/hooks/use-language';
import { RemoteEventIngredient, RemoteEventRecipe, RemoteEventSighting, useRemoteContent } from '@/lib/remote-content';

// Zelfde sleutels als `storageKey` in vissen.tsx/vogels.tsx/koken.tsx/insecten.tsx
// (zie `heartopia/hobby-list-screen.tsx`), zodat een score die je hier geeft
// ook zichtbaar is in het bijbehorende catalogusscherm en andersom.
const STORAGE_KEY_BY_TAB: Record<string, string> = {
  fish: 'heartopia:vissen:stars',
  birds: 'heartopia:vogels:stars',
  recipes: 'heartopia:koken:stars',
  insects: 'heartopia:insecten:stars',
  flowers: 'heartopia:event:bloemen:stars',
};
const LEGACY_STORAGE_KEY = 'heartopia:event:sterren';

/**
 * Elke keer dat een event-item in `remote-content.json` een naamscorrectie
 * krijgt (bv. een verkeerd vertaalde in-game naam), verandert de sleutel
 * waaronder de sterrenbeoordeling wordt opgeslagen (die is namelijk de
 * weergavenaam zelf). Zonder migratie raakt een speler die al een score had
 * gegeven die score kwijt. Voeg bij elke naamswijziging een { tab, from, to }
 * entry toe — de migratie hieronder verhuist de opgeslagen score dan
 * automatisch naar de nieuwe naam.
 */
const NAME_ALIASES: { tab: string; from: string; to: string }[] = [
  { tab: 'fish', from: 'Naaldloze Inktvis', to: 'Ruggengraatloze Inktvis' },
  { tab: 'fish', from: 'Needleless Squid', to: 'Spineless Cuttlefish' },
  { tab: 'fish', from: 'Tijgerinktvis', to: 'Farao-Inktvis' },
  { tab: 'fish', from: 'Tiger Squid', to: 'Pharaoh Cuttlefish' },
  { tab: 'fish', from: 'Golden Squid', to: 'Golden Cuttlefish' },
  { tab: 'fish', from: 'Blauwlicht Zee-engel', to: 'Blauwe Zee-engel' },
  { tab: 'fish', from: 'Blue Light Sea Angel', to: 'Blue Sea Angel' },
  { tab: 'insects', from: 'Paddenstoelen Mestkever', to: 'Shiitake Mestkever' },
  { tab: 'insects', from: 'Mushroom Dung Beetle', to: 'Shiitake Dung Beetle' },
  { tab: 'recipes', from: 'Tom Yum Kung Naaldloze Inktvisnoedels', to: 'Tom Yum Kung Ruggengraatloze Inktvisnoedels' },
  { tab: 'recipes', from: 'Tom Yum Kung Needle-Free Cuttlefish Noodles', to: 'Tom Yum Kung Spineless Cuttlefish Noodles' },
  { tab: 'recipes', from: 'Tom Yum Kung Tijgerinktvisnoedels', to: 'Tom Yum Kung Farao-Inktvisnoedels' },
  { tab: 'recipes', from: 'Tom Yum Kung Tiger Squid Noodles', to: 'Tom Yum Kung Pharaoh Cuttlefish Noodles' },
  { tab: 'recipes', from: 'Tom Yum Kung Golden Squid Noodles', to: 'Tom Yum Kung Golden Cuttlefish Noodles' },
  { tab: 'recipes', from: 'Physalis-Flavored Hot Cocoa', to: 'Cape Gooseberry Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Bosbessen Warme Chocomelk', to: 'Physalis & Bosbes Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Blueberry Hot Cocoa', to: 'Cape Gooseberry & Blueberry Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Framboos Warme Chocomelk', to: 'Physalis & Framboos Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Raspberry Hot Cocoa', to: 'Cape Gooseberry & Raspberry Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Ananas Warme Chocomelk', to: 'Physalis & Ananas Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Pineapple Hot Cocoa', to: 'Cape Gooseberry & Pineapple Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Appel Warme Chocomelk', to: 'Physalis & Appel Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Apple Hot Cocoa', to: 'Cape Gooseberry & Apple Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Mandarijn Warme Chocomelk', to: 'Physalis & Mandarijn Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Orange Hot Cocoa', to: 'Cape Gooseberry & Mandarin Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Aardbei Warme Chocomelk', to: 'Physalis & Aardbei Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Strawberry Hot Cocoa', to: 'Cape Gooseberry & Strawberry Hot Cocoa' },
  { tab: 'recipes', from: 'Lantaarn Druif Warme Chocomelk', to: 'Physalis & Druif Warme Chocomelk' },
  { tab: 'recipes', from: 'Lantern Grape Hot Cocoa', to: 'Cape Gooseberry & Grape Hot Cocoa' },
  { tab: 'recipes', from: 'Tom Yum Kung Squid Noodles', to: 'Tom Yum Kung Cuttlefish Noodles' },
  { tab: 'recipes', from: 'Heerlijke Maaltijd in het Bos', to: 'Maaltijd in het Schemerwoud' },
  { tab: 'recipes', from: 'Wonderful Meal in the Forest', to: 'Gloomwood Meal' },
];

const STRINGS = {
  nl: {
    title: 'Huidig Event',
    disclaimer:
      'Dit tabblad toont alleen content van het HUIDIGE event. Zodra dit event eindigt, vervangen we deze lijst door de vissen, insecten, vogels en recepten van het nieuwe event — oude event-content is dan niet meer te behalen.',
    insectsNote: 'Nog niet ontgrendeld deze season — insecten komen beschikbaar in Week 3 via Naniwa. We vullen dit aan zodra bekend.',
    fish: 'Vissen',
    birds: 'Vogels',
    recipes: 'Recepten',
    insects: 'Insecten',
    flowers: 'Bloemen',
    ingredients: 'Wilde ingrediënten',
    bestResult: 'Hoogste resultaat',
    totalStars: 'Totaal verzameld',
    overview: 'Overzicht',
    collectionPoints: 'Seizoenspunten',
    empty: 'Geen actief event op dit moment — zodra een nieuw event begint, komt de content hier te staan.',
    goldLabel: 'Goud (verkocht aan Albert Jr.)',
    tokensLabel: 'Tokens (verkocht aan Azure)',
    priceLabel: 'Verkoopprijs',
  },
  en: {
    title: 'Current Event',
    disclaimer:
      "This tab only shows content from the CURRENT event. Once this event ends, we'll replace this list with the fish, insects, birds and recipes of the new event — old event content can no longer be obtained then.",
    insectsNote: "Not unlocked yet this season — insects become available in Week 3 via Naniwa. We'll fill this in once known.",
    fish: 'Fish',
    birds: 'Birds',
    recipes: 'Recipes',
    insects: 'Insects',
    flowers: 'Flowers',
    ingredients: 'Wild Ingredients',
    bestResult: 'Best result',
    totalStars: 'Total collected',
    overview: 'Overview',
    collectionPoints: 'Season Collection Points',
    empty: 'No active event right now — once a new event starts, its content will appear here.',
    goldLabel: 'Gold (sold to Albert Jr.)',
    tokensLabel: 'Tokens (sold to Azure)',
    priceLabel: 'Selling price',
  },
  es: {
    title: 'Evento Actual',
    disclaimer:
      'Esta pestaña solo muestra contenido del evento ACTUAL. En cuanto termine este evento, sustituiremos esta lista por los peces, insectos, aves y recetas del nuevo evento — el contenido del evento anterior ya no se podrá conseguir.',
    insectsNote: 'Todavía no desbloqueado esta temporada — los insectos estarán disponibles en la Semana 3 a través de Naniwa. Lo completaremos en cuanto se sepa.',
    fish: 'Peces',
    birds: 'Aves',
    recipes: 'Recetas',
    insects: 'Insectos',
    flowers: 'Flores',
    ingredients: 'Ingredientes Silvestres',
    bestResult: 'Mejor resultado',
    totalStars: 'Total conseguido',
    overview: 'Resumen',
    collectionPoints: 'Puntos de la temporada',
    empty: 'No hay ningún evento activo en este momento — en cuanto empiece un nuevo evento, su contenido aparecerá aquí.',
    goldLabel: 'Oro (vendido a Albert Jr.)',
    tokensLabel: 'Fichas (vendidas a Azure)',
    priceLabel: 'Precio de venta',
  },
  pt: {
    title: 'Evento Atual',
    disclaimer:
      'Esta aba mostra apenas conteúdo do evento ATUAL. Assim que este evento terminar, vamos substituir esta lista pelos peixes, insetos, pássaros e receitas do novo evento — o conteúdo do evento antigo não poderá mais ser obtido.',
    insectsNote: 'Ainda não desbloqueado nesta temporada — os insetos ficam disponíveis na Semana 3 via Naniwa. Vamos completar isso assim que for conhecido.',
    fish: 'Peixes',
    birds: 'Pássaros',
    recipes: 'Receitas',
    insects: 'Insetos',
    flowers: 'Flores',
    ingredients: 'Ingredientes Selvagens',
    bestResult: 'Melhor resultado',
    totalStars: 'Total conquistado',
    overview: 'Resumo',
    collectionPoints: 'Pontos da temporada',
    empty: 'Nenhum evento ativo no momento — assim que um novo evento começar, o conteúdo vai aparecer aqui.',
    goldLabel: 'Ouro (vendido a Albert Jr.)',
    tokensLabel: 'Fichas (vendidas a Azure)',
    priceLabel: 'Preço de venda',
  },
  fr: {
    title: 'Événement Actuel',
    disclaimer:
      "Cet onglet affiche uniquement le contenu de l'événement ACTUEL. Dès que cet événement se termine, nous remplacerons cette liste par les poissons, insectes, oiseaux et recettes du nouvel événement — le contenu de l'ancien événement ne pourra alors plus être obtenu.",
    insectsNote: "Pas encore débloqué cette saison — les insectes seront disponibles en Semaine 3 via Naniwa. On complétera ça dès que ce sera connu.",
    fish: 'Poissons',
    birds: 'Oiseaux',
    recipes: 'Recettes',
    insects: 'Insectes',
    flowers: 'Fleurs',
    ingredients: 'Ingrédients Sauvages',
    bestResult: 'Meilleur résultat',
    totalStars: 'Total obtenu',
    overview: 'Aperçu',
    collectionPoints: 'Points de la saison',
    empty: "Aucun événement actif pour le moment — dès qu'un nouvel événement commence, son contenu apparaîtra ici.",
    goldLabel: 'Or (vendu à Albert Jr.)',
    tokensLabel: 'Jetons (vendus à Azure)',
    priceLabel: 'Prix de vente',
  },
  de: {
    title: 'Aktuelles Event',
    disclaimer:
      'Dieser Tab zeigt nur Inhalte des AKTUELLEN Events. Sobald dieses Event endet, ersetzen wir diese Liste durch die Fische, Insekten, Vögel und Rezepte des neuen Events — Inhalte des alten Events sind dann nicht mehr erhältlich.',
    insectsNote: 'Diese Season noch nicht freigeschaltet — Insekten werden in Woche 3 über Naniwa verfügbar. Wir ergänzen das, sobald es bekannt ist.',
    fish: 'Fische',
    birds: 'Vögel',
    recipes: 'Rezepte',
    insects: 'Insekten',
    flowers: 'Blumen',
    ingredients: 'Wilde Zutaten',
    bestResult: 'Bestes Ergebnis',
    totalStars: 'Insgesamt gesammelt',
    overview: 'Übersicht',
    collectionPoints: 'Saisonpunkte',
    empty: 'Momentan kein aktives Event — sobald ein neues Event beginnt, erscheint der Inhalt hier.',
    goldLabel: 'Gold (verkauft an Albert Jr.)',
    tokensLabel: 'Token (verkauft an Azure)',
    priceLabel: 'Verkaufspreis',
  },
} as const;

type EventItem = {
  name: string;
  emoji: string;
  image?: ImageSourcePropType;
  spot?: string;
  note?: string | null;
  ingredients?: string[];
  gold?: (number | null)[] | null;
  tokens?: (number | null)[] | null;
  price?: number | null;
};

/** Illustraties voor event-exclusieve vissen/insecten/bloemen (op naam-EN, los van de event-rotatie). */
const EVENT_SIGHTING_IMAGES: Record<string, ImageSourcePropType> = {
  'Red Water Hyacinth': require('@/assets/images/flowers/red-water-hyacinth.png'),
  'Pictograph Spodoptera': require('@/assets/images/insects/pictograph-spodoptera.png'),
  'Longan Lanternfly': require('@/assets/images/insects/longan-lanternfly.png'),
  'Violin Beetle': require('@/assets/images/insects/violin-beetle.png'),
  'Golden Comb Tortoise Beetle': require('@/assets/images/insects/golden-comb-tortoise-beetle.png'),
  'Poodle Moth': require('@/assets/images/insects/poodle-moth.png'),
  'Horn Box Puffer': require('@/assets/images/fish/horn-box-puffer.png'),
  'Golden Bristlenose Pleco': require('@/assets/images/fish/golden-bristlenose-pleco.png'),
  Medaka: require('@/assets/images/fish/medaka.png'),
  'Golden Pink Guppy': require('@/assets/images/fish/golden-pink-guppy.png'),
  'Sky Blue Ribbon Guppy': require('@/assets/images/fish/sky-blue-ribbon-guppy.png'),
};

function mapSighting(item: RemoteEventSighting, language: Language): EventItem {
  const name = language === 'es' ? item.nameEs ?? item.nameEn : language === 'pt' ? item.namePt ?? item.nameEn : language === 'fr' ? item.nameFr ?? item.nameEn : language === 'de' ? item.nameDe ?? item.nameEn : language === 'en' ? item.nameEn : item.nameNl;
  const spot = language === 'es' ? item.spotEs ?? item.spotEn : language === 'pt' ? item.spotPt ?? item.spotEn : language === 'fr' ? item.spotFr ?? item.spotEn : language === 'de' ? item.spotDe ?? item.spotEn : language === 'en' ? item.spotEn : item.spotNl;
  const note = language === 'es' ? item.noteEs ?? item.noteEn : language === 'pt' ? item.notePt ?? item.noteEn : language === 'fr' ? item.noteFr ?? item.noteEn : language === 'de' ? item.noteDe ?? item.noteEn : language === 'en' ? item.noteEn : item.noteNl;
  return {
    name,
    spot,
    note,
    emoji: item.emoji,
    image: EVENT_SIGHTING_IMAGES[item.nameEn],
    gold: item.gold,
    tokens: item.tokens,
  };
}

function mapIngredient(item: RemoteEventIngredient, language: Language): EventItem {
  const name = language === 'es' ? item.nameEs ?? item.nameEn : language === 'pt' ? item.namePt ?? item.nameEn : language === 'fr' ? item.nameFr ?? item.nameEn : language === 'de' ? item.nameDe ?? item.nameEn : language === 'en' ? item.nameEn : item.nameNl;
  const spot = language === 'es' ? item.spotEs ?? item.spotEn : language === 'pt' ? item.spotPt ?? item.spotEn : language === 'fr' ? item.spotFr ?? item.spotEn : language === 'de' ? item.spotDe ?? item.spotEn : language === 'en' ? item.spotEn : item.spotNl;
  const note = language === 'es' ? item.noteEs ?? item.noteEn : language === 'pt' ? item.notePt ?? item.noteEn : language === 'fr' ? item.noteFr ?? item.noteEn : language === 'de' ? item.noteDe ?? item.noteEn : language === 'en' ? item.noteEn : item.noteNl;
  return {
    name,
    spot,
    note,
    emoji: item.emoji,
    price: item.price,
  };
}

function mapRecipe(item: RemoteEventRecipe, language: Language): EventItem {
  const name = language === 'es' ? item.nameEs ?? item.nameEn : language === 'pt' ? item.namePt ?? item.nameEn : language === 'fr' ? item.nameFr ?? item.nameEn : language === 'de' ? item.nameDe ?? item.nameEn : language === 'en' ? item.nameEn : item.nameNl;
  const ingredients = language === 'es' ? item.ingredientsEs ?? item.ingredientsEn : language === 'pt' ? item.ingredientsPt ?? item.ingredientsEn : language === 'fr' ? item.ingredientsFr ?? item.ingredientsEn : language === 'de' ? item.ingredientsDe ?? item.ingredientsEn : language === 'en' ? item.ingredientsEn : item.ingredientsNl;
  return {
    name,
    ingredients,
    emoji: item.emoji,
    gold: item.gold,
    tokens: item.tokens,
  };
}

export default function EventsScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];
  const bundledEventFish = useEventFish();
  const bundledEventBirds = useEventBirds();
  const bundledEventRecipes = useEventRecipes();
  const bundledEventInsects = useEventInsects();
  const { payload } = useRemoteContent();
  const remoteEvent = payload?.event;
  const [tab, setTab] = useState('fish');
  const [stars, setStars] = useState<Record<string, number>>({});
  const [overviewStars, setOverviewStars] = useState<Record<string, Record<string, number>>>({});

  const eventFish = remoteEvent ? remoteEvent.fish.map((item) => mapSighting(item, language)) : bundledEventFish;
  const eventBirds = remoteEvent ? remoteEvent.birds.map((item) => mapSighting(item, language)) : bundledEventBirds;
  const eventRecipes = remoteEvent ? remoteEvent.recipes.map((item) => mapRecipe(item, language)) : bundledEventRecipes;
  const eventInsects = remoteEvent ? remoteEvent.insects.map((item) => mapSighting(item, language)) : bundledEventInsects;
  const eventFlowers = remoteEvent?.flowers ? remoteEvent.flowers.map((item) => mapSighting(item, language)) : [];
  const eventIngredients = remoteEvent?.ingredients ? remoteEvent.ingredients.map((item) => mapIngredient(item, language)) : [];
  const eventMeta = useCurrentEventMeta();
  const subtitle = `${eventMeta.emoji} ${eventMeta.name} · ${eventMeta.dates}`;

  const TABS: { key: string; label: string; items: EventItem[] }[] = [
    { key: 'overview', label: s.overview, items: [] },
    { key: 'fish', label: s.fish, items: eventFish },
    { key: 'birds', label: s.birds, items: eventBirds },
    { key: 'recipes', label: s.recipes, items: eventRecipes },
    { key: 'insects', label: s.insects, items: eventInsects },
    { key: 'flowers', label: s.flowers, items: eventFlowers },
    { key: 'ingredients', label: s.ingredients, items: eventIngredients },
  ];

  useEffect(() => {
    const storageKey = STORAGE_KEY_BY_TAB[tab];
    if (!storageKey) {
      setStars({});
      return;
    }
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        let parsed: Record<string, number> = raw ? JSON.parse(raw) : {};
        let migrated = false;
        for (const alias of NAME_ALIASES) {
          if (alias.tab !== tab) continue;
          if (parsed[alias.from] != null && parsed[alias.to] == null) {
            parsed = { ...parsed, [alias.to]: parsed[alias.from] };
            delete parsed[alias.from];
            migrated = true;
          }
        }
        if (migrated) {
          await AsyncStorage.setItem(storageKey, JSON.stringify(parsed));
        }
        setStars(parsed);
      } catch {
        setStars({});
      }
    })();
  }, [tab]);

  // Laadt de sterren van ALLE categorieën tegelijk (niet alleen het actieve
  // tabblad) zodra het Overzicht-tabblad geopend wordt, zodat daar een
  // totaaloverzicht over het hele event getoond kan worden.
  useEffect(() => {
    if (tab !== 'overview') return;
    (async () => {
      const entries = await Promise.all(
        Object.entries(STORAGE_KEY_BY_TAB).map(async ([tabKey, storageKey]) => {
          try {
            const raw = await AsyncStorage.getItem(storageKey);
            return [tabKey, raw ? JSON.parse(raw) : {}] as const;
          } catch {
            return [tabKey, {}] as const;
          }
        })
      );
      setOverviewStars(Object.fromEntries(entries));
    })();
  }, [tab]);

  // Eenmalige migratie: sterren die vóór deze update onder de oude, losse
  // sleutel stonden, worden per categorie verdeeld naar de gedeelde sleutels
  // hierboven, zodat bestaande scores niet verloren gaan.
  useEffect(() => {
    (async () => {
      try {
        const legacyRaw = await AsyncStorage.getItem(LEGACY_STORAGE_KEY);
        if (!legacyRaw) return;
        const legacyStars: Record<string, number> = JSON.parse(legacyRaw);
        const namesByTab: Record<string, Set<string>> = {
          fish: new Set(eventFish.map((i) => i.name)),
          birds: new Set(eventBirds.map((i) => i.name)),
          recipes: new Set(eventRecipes.map((i) => i.name)),
          insects: new Set(eventInsects.map((i) => i.name)),
        };
        for (const tabKey of Object.keys(STORAGE_KEY_BY_TAB)) {
          const entries = Object.entries(legacyStars).filter(([name]) => namesByTab[tabKey].has(name));
          if (entries.length === 0) continue;
          const storageKeyForTab = STORAGE_KEY_BY_TAB[tabKey];
          const existingRaw = await AsyncStorage.getItem(storageKeyForTab);
          const existing = existingRaw ? JSON.parse(existingRaw) : {};
          await AsyncStorage.setItem(storageKeyForTab, JSON.stringify({ ...existing, ...Object.fromEntries(entries) }));
        }
        await AsyncStorage.removeItem(LEGACY_STORAGE_KEY);
        const raw = await AsyncStorage.getItem(STORAGE_KEY_BY_TAB[tab]);
        setStars(raw ? JSON.parse(raw) : {});
      } catch {
        // migratie mislukt, oude data blijft staan voor een volgende poging
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setItemStar = async (name: string, value: number) => {
    const storageKey = STORAGE_KEY_BY_TAB[tab];
    if (!storageKey) return;
    const current = stars[name] ?? 0;
    const nextValue = value === current ? 0 : value;
    const updated = { ...stars, [name]: nextValue };
    setStars(updated);
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const activeTab = TABS.find((t) => t.key === tab)!;
  const hasStars = !!STORAGE_KEY_BY_TAB[tab];
  const totalStars = hasStars ? activeTab.items.reduce((sum, item) => sum + (stars[item.name] || 0), 0) : 0;
  const maxStars = hasStars ? activeTab.items.length * 5 : 0;

  const CATEGORY_SUMMARIES = [
    { key: 'fish', emoji: '🐟', label: s.fish, items: eventFish },
    { key: 'birds', emoji: '🐦', label: s.birds, items: eventBirds },
    { key: 'recipes', emoji: '🍲', label: s.recipes, items: eventRecipes },
    { key: 'insects', emoji: '🦋', label: s.insects, items: eventInsects },
    { key: 'flowers', emoji: '🌸', label: s.flowers, items: eventFlowers },
  ].map((c) => {
    const starsForCat = overviewStars[c.key] || {};
    const total = c.items.reduce((sum, item) => sum + (starsForCat[item.name] || 0), 0);
    const max = c.items.length * 5;
    return { ...c, total, max };
  });
  const grandTotal = CATEGORY_SUMMARIES.reduce((sum, c) => sum + c.total, 0);
  const grandMax = CATEGORY_SUMMARIES.reduce((sum, c) => sum + c.max, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/events" title="Huidig Event" description="Alle info over het huidige Heartopia-event: beloningen, vissen, vogels en insecten." />
      <ScreenHeader
        gradient={['#3D7EA6', '#6EC6E8']}
        icon={eventMeta.emoji}
        title={s.title}
        subtitle={subtitle}
        tabs={TABS}
        activeTab={tab}
        onTabChange={setTab}
      />
      {tab === 'overview' ? (
        <View style={styles.listContent}>
          <View style={styles.collectionPointsBox}>
            <Text style={styles.collectionPointsLabel}>{s.collectionPoints}</Text>
            <Text style={styles.collectionPointsValue}>⭐ {grandTotal}/{grandMax}</Text>
          </View>
          <View style={styles.categoryGrid}>
            {CATEGORY_SUMMARIES.map((c) => (
              <View key={c.key} style={styles.categoryCard}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryEmoji}>{c.emoji}</Text>
                </View>
                <Text style={styles.categoryLabel} numberOfLines={1}>{c.label}</Text>
                <Text style={styles.categoryValue}>⭐ {c.total}/{c.max}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : (
      <FlatList
        data={activeTab.items}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={{ gap: 10, marginBottom: 10 }}>
            <DisclaimerBox text={s.disclaimer} />
            {tab === 'insects' && eventInsects.length === 0 && <DisclaimerBox text={s.insectsNote} warning />}
            {hasStars && activeTab.items.length > 0 && (
              <View style={styles.totalStarsBox}>
                <Text style={styles.totalStarsLabel}>{s.totalStars}</Text>
                <Text style={styles.totalStarsValue}>{totalStars} / {maxStars} ⭐</Text>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={tab === 'insects' && eventInsects.length === 0 ? null : <Text style={styles.emptyText}>{s.empty}</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.topRow}>
              <View style={styles.emojiBadge}>
                {item.image ? (
                  <Image source={item.image} style={styles.emojiImage} resizeMode="contain" />
                ) : (
                  <Text style={styles.emoji}>{item.emoji}</Text>
                )}
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.name}
                </Text>
                {stars[item.name] > 0 && <Text style={styles.starsText}>{'★'.repeat(stars[item.name])}</Text>}
              </View>
            </View>
            {item.spot && <Text style={styles.spot}>📍 {item.spot}</Text>}
            {item.ingredients && (
              <View style={styles.ingredientRow}>
                {item.ingredients.map((ing) => (
                  <Text key={ing} style={styles.ingredientPill}>
                    {ing}
                  </Text>
                ))}
              </View>
            )}
            {item.note && <Text style={styles.note}>⚠️ {item.note}</Text>}
            {item.price != null && (
              <View style={styles.priceBox}>
                <Text style={styles.priceLabel}>{s.priceLabel}</Text>
                <Text style={styles.priceValue}>{item.price}🪙</Text>
              </View>
            )}
            {item.gold && (
              <View style={styles.priceBox}>
                <Text style={styles.priceLabel}>{s.goldLabel}</Text>
                <Text style={styles.priceValue}>{item.gold.map((v, i) => `${i + 1}★ ${v != null ? `${v}🪙` : '—'}`).join('   ')}</Text>
              </View>
            )}
            {item.tokens && (
              <View style={styles.priceBox}>
                <Text style={styles.priceLabel}>{s.tokensLabel}</Text>
                <Text style={styles.priceValue}>{item.tokens.map((v, i) => `${i + 1}★ ${v != null ? `${v}🎫` : '—'}`).join('   ')}</Text>
              </View>
            )}
            {STORAGE_KEY_BY_TAB[tab] && (
              <View style={styles.starBox}>
                <Text style={styles.starBoxLabel}>{s.bestResult}</Text>
                <StarRow value={stars[item.name] || 0} onSet={(n) => setItemStar(item.name, n)} />
              </View>
            )}
          </View>
        )}
      />
      )}
    </SafeAreaView>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    listContent: { padding: 16, gap: 10 },
    emptyText: { fontSize: 13, color: c.forestSoft, textAlign: 'center', padding: 24, lineHeight: 19 },
    card: { backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.line, padding: 14, marginBottom: 10 },
    topRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    emojiBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: c.iconBg, alignItems: 'center', justifyContent: 'center' },
    emoji: { fontSize: 18 },
    emojiImage: { width: 34, height: 34 },
    cardText: { flex: 1 },
    cardTitle: { fontSize: 15, fontWeight: '700', color: c.forest },
    starsText: { fontSize: 12, fontWeight: '700', color: c.yellow, marginTop: 2 },
    spot: { fontSize: 12, color: c.forestSoft, marginTop: 8 },
    ingredientRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 },
    ingredientPill: { fontSize: 11, color: c.forestSoft, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
    note: { fontSize: 11, fontWeight: '700', color: c.coralDark, marginTop: 8 },
    priceBox: { marginTop: 8, padding: 8, borderRadius: 8, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, gap: 2 },
    priceLabel: { fontSize: 11, fontWeight: '700', color: c.forest },
    priceValue: { fontSize: 12, color: c.forestSoft },
    starBox: { marginTop: 10, padding: 8, borderRadius: 8, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    starBoxLabel: { fontSize: 12, fontWeight: '700', color: c.forest },
    totalStarsBox: { padding: 12, borderRadius: 12, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    totalStarsLabel: { fontSize: 13, fontWeight: '700', color: c.forest },
    totalStarsValue: { fontSize: 15, fontWeight: '700', color: c.yellow },
    collectionPointsBox: { padding: 14, borderRadius: 12, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
    collectionPointsLabel: { fontSize: 14, fontWeight: '700', color: c.forest },
    collectionPointsValue: { fontSize: 17, fontWeight: '700', color: c.yellow },
    categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    categoryCard: { width: '31%', backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.line, padding: 12, alignItems: 'center', gap: 6 },
    categoryBadge: { width: 48, height: 48, borderRadius: 24, backgroundColor: c.iconBg, alignItems: 'center', justifyContent: 'center' },
    categoryEmoji: { fontSize: 22 },
    categoryLabel: { fontSize: 12, fontWeight: '700', color: c.forest, textAlign: 'center' },
    categoryValue: { fontSize: 13, fontWeight: '700', color: c.yellow },
  });
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HobbyLevelBox } from '@/components/heartopia/hobby-level-box';
import { InfoCard } from '@/components/heartopia/info-card';
import { LevelStepper } from '@/components/heartopia/level-stepper';
import { RelatedPages } from '@/components/heartopia/related-pages';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { SeoHead } from '@/components/heartopia/seo-head';
import { StarRow } from '@/components/heartopia/star-row';
import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { useCatActions } from '@/data/cat-actions';
import { CatItem, useCats } from '@/data/cats';
import { useDogActions } from '@/data/dog-actions';
import { DogItem, useDogs } from '@/data/dogs';
import { useCatSafeFish } from '@/data/fish';
import { useDogSafeRecipes } from '@/data/recipes';
import { useDogSafeWildFruit } from '@/data/wild-fruit';
import { useDogSafeWildMushrooms } from '@/data/wild-mushrooms';
import { Language, useLanguage } from '@/hooks/use-language';

const BONDS_KEY = 'heartopia:huisdieren:vriendschap';
const ACTIONS_KEY = 'heartopia:huisdieren:acties';
const FEEDING_KEY = 'heartopia:huisdieren:voeding-items';
const NAMES_KEY = 'heartopia:huisdieren:namen';
const TRIED_DISHES_KEY = 'heartopia:huisdieren:geprobeerde-gerechten';
const PET_LEVEL_KEY = 'heartopia:huisdieren:niveau';
const PET_LEVEL_MAX = 10;

interface FeedingEntry {
  text: string;
  favorite: boolean;
  disliked: boolean;
}

/** Oude opslag had 1 naam (string) per ras; migreert dat naar het huidige array-formaat. */
function migratePetNames(raw: Record<string, string | string[]>): Record<string, string[]> {
  const migrated: Record<string, string[]> = {};
  for (const [breed, value] of Object.entries(raw)) {
    migrated[breed] = Array.isArray(value) ? value : [value];
  }
  return migrated;
}

const FAVORITE_FOOD_NOTE = {
  nl: 'Let op: het favoriete eten verschilt per individueel dier, niet per ras.',
  en: 'Note: favorite food differs per individual animal, not per breed.',
  es: 'Ten en cuenta: la comida favorita varía según cada animal individual, no según la raza.',
  pt: 'Atenção: a comida favorita varia por bichinho individual, não por raça.',
  fr: "Note : la nourriture préférée varie selon chaque animal individuel, pas selon la race.",
  de: 'Achtung: Das Lieblingsessen unterscheidet sich pro einzelnem Tier, nicht pro Rasse.',
} as const;

/** Voer uit de winkel (Joan), bevestigd door de gebruiker in-game (sep 2026) — geen recept, dus los van RECIPES_RAW gehouden. */
const PET_FOOD_ITEMS: Record<Language, { cat: { name: string; emoji: string }[]; dog: { name: string; emoji: string }[] }> = {
  nl: { cat: [{ name: 'Kattenvoer', emoji: '🥫' }, { name: 'Universeel Huisdiervoer', emoji: '🥫' }], dog: [{ name: 'Hondenvoer', emoji: '🥫' }, { name: 'Universeel Huisdiervoer', emoji: '🥫' }] },
  en: { cat: [{ name: 'Cat Food', emoji: '🥫' }, { name: 'Universal Pet Food', emoji: '🥫' }], dog: [{ name: 'Dog Food', emoji: '🥫' }, { name: 'Universal Pet Food', emoji: '🥫' }] },
  es: { cat: [{ name: 'Comida para Gatos', emoji: '🥫' }, { name: 'Comida Universal para Mascotas', emoji: '🥫' }], dog: [{ name: 'Comida para Perros', emoji: '🥫' }, { name: 'Comida Universal para Mascotas', emoji: '🥫' }] },
  pt: { cat: [{ name: 'Ração para Gato', emoji: '🥫' }, { name: 'Ração Universal para Animais', emoji: '🥫' }], dog: [{ name: 'Ração para Cachorro', emoji: '🥫' }, { name: 'Ração Universal para Animais', emoji: '🥫' }] },
  fr: { cat: [{ name: 'Nourriture pour chat', emoji: '🥫' }, { name: 'Nourriture universelle pour animaux', emoji: '🥫' }], dog: [{ name: 'Nourriture pour chien', emoji: '🥫' }, { name: 'Nourriture universelle pour animaux', emoji: '🥫' }] },
  de: { cat: [{ name: 'Katzenfutter', emoji: '🥫' }, { name: 'Universelles Tierfutter', emoji: '🥫' }], dog: [{ name: 'Hundefutter', emoji: '🥫' }, { name: 'Universelles Tierfutter', emoji: '🥫' }] },
};

const STRINGS = {
  nl: {
    title: 'Dog & Cat Moments',
    cats: 'Katten',
    dogs: 'Honden',
    sortAz: '🔤 A-Z sorteren',
    adoptionSlots: 'Adoptieslots per level',
    care: 'Verzorging',
    careValue: 'Aaien, voeren, wassen, samen zijn, trucjes, wandelen',
    randomTraits: 'Favoriete eten en persoonlijkheid verschillen per individueel dier — ontdek het zelf!',
    friendshipLevel: 'Vriendschapsniveau',
    trainedActions: 'Getrainde Acties',
    feedingList: 'Voedingslijst',
    feedingCount: (n: number) => (n === 1 ? '1 item' : `${n} items`),
    feedingHint: 'Schrijf hier op wat je dit dier al hebt gevoerd, en tik op het hartje als het een favoriet blijkt te zijn, of op het kruisje als het dier het niet lust.',
    feedingPlaceholder: 'Bijv. appel, gegrilde champignon...',
    feedingAdd: 'Toevoegen',
    feedingEmpty: 'Nog niks ingevuld — voeg toe wat je al gevoerd hebt.',
    petNameLabel: 'Naam',
    petNamePlaceholder: 'Naam van je huisdier',
    petNameAdd: '+ Nog een naam',
    triedHint: 'Dit zijn de items die katten/honden daadwerkelijk kunnen eten (bevestigd in-game) — favoriete eten verschilt per dier, gebruik dit als aftekenlijst van wat je al geprobeerd hebt. Rauwe gewassen eten ze niet.',
    triedRecipes: 'Gerechten',
    triedPetFood: 'Voer uit de winkel',
    triedFish: 'Vissen',
    triedWildMushrooms: 'Wilde paddenstoelen',
    triedWildFruit: 'Wilde vruchten',
  },
  en: {
    title: 'Dog & Cat Moments',
    cats: 'Cats',
    dogs: 'Dogs',
    sortAz: '🔤 Sort A-Z',
    adoptionSlots: 'Adoption slots per level',
    care: 'Care',
    careValue: 'Petting, feeding, washing, hanging out, tricks, walking',
    randomTraits: 'Favorite food and personality differ per individual animal — discover it yourself!',
    friendshipLevel: 'Friendship level',
    trainedActions: 'Trained Actions',
    feedingList: 'Feeding List',
    feedingCount: (n: number) => (n === 1 ? '1 item' : `${n} items`),
    feedingHint: "Write down what you've fed this animal, and tap the heart if it turns out to be a favorite, or the cross if the animal doesn't like it.",
    feedingPlaceholder: 'E.g. apple, grilled mushroom...',
    feedingAdd: 'Add',
    feedingEmpty: "Nothing added yet — add what you've already fed.",
    petNameLabel: 'Name',
    petNamePlaceholder: "Your pet's name",
    petNameAdd: '+ Add another name',
    triedHint: "These are the items cats/dogs can actually eat (confirmed in-game) — favorite food differs per pet, use this as a checklist of what you've already tried. They won't eat raw crops.",
    triedRecipes: 'Dishes',
    triedPetFood: 'Shop food',
    triedFish: 'Fish',
    triedWildMushrooms: 'Wild mushrooms',
    triedWildFruit: 'Wild fruit',
  },
  es: {
    title: 'Dog & Cat Moments',
    cats: 'Gatos',
    dogs: 'Perros',
    sortAz: '🔤 Ordenar A-Z',
    adoptionSlots: 'Espacios de adopción por nivel',
    care: 'Cuidado',
    careValue: 'Acariciar, alimentar, lavar, pasar tiempo juntos, trucos, pasear',
    randomTraits: 'La comida favorita y la personalidad varían según cada animal individual — ¡descúbrelo tú mismo!',
    friendshipLevel: 'Nivel de amistad',
    trainedActions: 'Acciones entrenadas',
    feedingList: 'Lista de alimentación',
    feedingCount: (n: number) => (n === 1 ? '1 elemento' : `${n} elementos`),
    feedingHint: 'Anota aquí lo que ya le has dado de comer a este animal, toca el corazón si resulta ser un favorito, o la cruz si no le gusta.',
    feedingPlaceholder: 'Ej. manzana, champiñón a la parrilla...',
    feedingAdd: 'Añadir',
    feedingEmpty: 'Todavía no has añadido nada — añade lo que ya le has dado de comer.',
    petNameLabel: 'Nombre',
    petNamePlaceholder: 'Nombre de tu mascota',
    petNameAdd: '+ Añadir otro nombre',
    triedHint: 'Estos son los alimentos que gatos/perros realmente pueden comer (confirmado en el juego) — la comida favorita varía según cada mascota, úsalo como lista de lo que ya has probado. No comen cultivos crudos.',
    triedRecipes: 'Platos',
    triedPetFood: 'Comida de la tienda',
    triedFish: 'Peces',
    triedWildMushrooms: 'Setas silvestres',
    triedWildFruit: 'Frutas silvestres',
  },
  pt: {
    title: 'Dog & Cat Moments',
    cats: 'Gatos',
    dogs: 'Cachorros',
    sortAz: '🔤 Ordenar A-Z',
    adoptionSlots: 'Vagas de adoção por nível',
    care: 'Cuidados',
    careValue: 'Fazer carinho, alimentar, dar banho, passar tempo junto, truques, passear',
    randomTraits: 'Comida favorita e personalidade variam por animal individual — descubra você mesmo!',
    friendshipLevel: 'Nível de amizade',
    trainedActions: 'Ações treinadas',
    feedingList: 'Lista de alimentação',
    feedingCount: (n: number) => (n === 1 ? '1 item' : `${n} itens`),
    feedingHint: 'Anote aqui o que você já deu de comer a este bichinho, toque no coração se for um favorito, ou no X se ele não gostar.',
    feedingPlaceholder: 'Ex.: maçã, cogumelo grelhado...',
    feedingAdd: 'Adicionar',
    feedingEmpty: 'Nada adicionado ainda — adicione o que você já deu de comer.',
    petNameLabel: 'Nome',
    petNamePlaceholder: 'Nome do seu bichinho',
    petNameAdd: '+ Adicionar outro nome',
    triedHint: 'Estes são os itens que gatos/cachorros realmente podem comer (confirmado no jogo) — a comida favorita varia por bichinho, use isso como lista do que você já experimentou. Eles não comem plantações cruas.',
    triedRecipes: 'Pratos',
    triedPetFood: 'Comida da loja',
    triedFish: 'Peixes',
    triedWildMushrooms: 'Cogumelos silvestres',
    triedWildFruit: 'Frutas silvestres',
  },
  fr: {
    title: 'Dog & Cat Moments',
    cats: 'Chats',
    dogs: 'Chiens',
    sortAz: '🔤 Trier A-Z',
    adoptionSlots: "Places d'adoption par niveau",
    care: 'Soins',
    careValue: 'Caresser, nourrir, laver, passer du temps ensemble, tours, promener',
    randomTraits: "La nourriture préférée et la personnalité varient selon chaque animal individuel — découvre-le toi-même !",
    friendshipLevel: "Niveau d'amitié",
    trainedActions: 'Actions entraînées',
    feedingList: "Liste d'alimentation",
    feedingCount: (n: number) => (n === 1 ? '1 élément' : `${n} éléments`),
    feedingHint: "Note ici ce que tu as déjà donné à manger à cet animal, touche le cœur si ça s'avère être un favori, ou la croix si l'animal n'aime pas ça.",
    feedingPlaceholder: 'Ex. pomme, champignon grillé...',
    feedingAdd: 'Ajouter',
    feedingEmpty: "Rien d'ajouté pour l'instant — ajoute ce que tu lui as déjà donné à manger.",
    petNameLabel: 'Nom',
    petNamePlaceholder: 'Nom de ton animal',
    petNameAdd: '+ Ajouter un autre nom',
    triedHint: "Voici les aliments que les chats/chiens peuvent vraiment manger (confirmé en jeu) — la nourriture préférée varie selon chaque animal, utilise ceci comme une liste de ce que tu as déjà essayé. Ils ne mangent pas de cultures crues.",
    triedRecipes: 'Plats',
    triedPetFood: 'Nourriture du magasin',
    triedFish: 'Poissons',
    triedWildMushrooms: 'Champignons sauvages',
    triedWildFruit: 'Fruits sauvages',
  },
  de: {
    title: 'Dog & Cat Moments',
    cats: 'Katzen',
    dogs: 'Hunde',
    sortAz: '🔤 A-Z sortieren',
    adoptionSlots: 'Adoptionsplätze pro Level',
    care: 'Pflege',
    careValue: 'Streicheln, füttern, waschen, zusammen sein, Tricks, spazieren gehen',
    randomTraits: 'Lieblingsessen und Persönlichkeit unterscheiden sich pro einzelnem Tier — finde es selbst heraus!',
    friendshipLevel: 'Freundschaftslevel',
    trainedActions: 'Trainierte Aktionen',
    feedingList: 'Fütterungsliste',
    feedingCount: (n: number) => (n === 1 ? '1 Eintrag' : `${n} Einträge`),
    feedingHint: 'Schreib hier auf, was du diesem Tier schon gefüttert hast, und tippe aufs Herz, wenn es sich als Favorit herausstellt, oder aufs Kreuz, wenn es das Tier nicht mag.',
    feedingPlaceholder: 'Z. B. Apfel, gegrillter Pilz...',
    feedingAdd: 'Hinzufügen',
    feedingEmpty: 'Noch nichts eingetragen — füge hinzu, was du ihm schon gefüttert hast.',
    petNameLabel: 'Name',
    petNamePlaceholder: 'Name deines Haustiers',
    petNameAdd: '+ Weiteren Namen hinzufügen',
    triedHint: 'Das sind die Dinge, die Katzen/Hunde wirklich essen können (im Spiel bestätigt) — das Lieblingsessen ist bei jedem Tier anders, nutze dies als Checkliste für das, was du schon ausprobiert hast. Rohe Feldfrüchte fressen sie nicht.',
    triedRecipes: 'Gerichte',
    triedPetFood: 'Futter aus dem Laden',
    triedFish: 'Fische',
    triedWildMushrooms: 'Wildpilze',
    triedWildFruit: 'Wildfrüchte',
  },
} as const;

export default function HuisdierenScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];
  const CAT_ACTIONS = useCatActions();
  const CATS = useCats();
  const DOG_ACTIONS = useDogActions();
  const DOGS = useDogs();
  const CAT_SAFE_FISH = useCatSafeFish();
  const DOG_SAFE_RECIPES = useDogSafeRecipes();
  const DOG_SAFE_WILD_MUSHROOMS = useDogSafeWildMushrooms();
  const DOG_SAFE_WILD_FRUIT = useDogSafeWildFruit();
  const [tab, setTab] = useState<'cats' | 'dogs'>('cats');
  const petFood = PET_FOOD_ITEMS[language];
  const TRIED_ITEMS = useMemo(
    () =>
      tab === 'cats'
        ? [
            { label: s.triedPetFood, items: petFood.cat },
            { label: s.triedFish, items: CAT_SAFE_FISH },
          ]
        : [
            { label: s.triedPetFood, items: petFood.dog },
            { label: s.triedRecipes, items: DOG_SAFE_RECIPES },
            { label: s.triedWildMushrooms, items: DOG_SAFE_WILD_MUSHROOMS },
            { label: s.triedWildFruit, items: DOG_SAFE_WILD_FRUIT },
          ],
    [tab, s, petFood, CAT_SAFE_FISH, DOG_SAFE_RECIPES, DOG_SAFE_WILD_MUSHROOMS, DOG_SAFE_WILD_FRUIT]
  );
  const [openName, setOpenName] = useState<string | null>(null);
  const [foodOpenName, setFoodOpenName] = useState<string | null>(null);
  const [actionsOpenName, setActionsOpenName] = useState<string | null>(null);
  const [foodInput, setFoodInput] = useState('');
  const [bonds, setBonds] = useState<Record<string, number>>({});
  const [actions, setActions] = useState<Record<string, number>>({});
  const [feeding, setFeeding] = useState<Record<string, FeedingEntry[]>>({});
  const [petNames, setPetNames] = useState<Record<string, string[]>>({});
  const [triedDishes, setTriedDishes] = useState<Record<string, string[]>>({});
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [sortAz, setSortAz] = useState(false);
  const [petLevels, setPetLevels] = useState<Record<string, string>>({});

  useEffect(() => {
    (async () => {
      try {
        const [bondsRaw, actionsRaw, feedingRaw, namesRaw, triedRaw, petLevelsRaw] = await Promise.all([
          AsyncStorage.getItem(BONDS_KEY),
          AsyncStorage.getItem(ACTIONS_KEY),
          AsyncStorage.getItem(FEEDING_KEY),
          AsyncStorage.getItem(NAMES_KEY),
          AsyncStorage.getItem(TRIED_DISHES_KEY),
          AsyncStorage.getItem(PET_LEVEL_KEY),
        ]);
        setBonds(bondsRaw ? JSON.parse(bondsRaw) : {});
        setActions(actionsRaw ? JSON.parse(actionsRaw) : {});
        setFeeding(feedingRaw ? JSON.parse(feedingRaw) : {});
        setPetNames(namesRaw ? migratePetNames(JSON.parse(namesRaw)) : {});
        setTriedDishes(triedRaw ? JSON.parse(triedRaw) : {});
        setPetLevels(petLevelsRaw ? JSON.parse(petLevelsRaw) : {});
      } catch {
        setBonds({});
        setActions({});
        setFeeding({});
        setPetNames({});
        setTriedDishes({});
        setPetLevels({});
      }
    })();
  }, []);

  const setPetLevel = (value: string) => {
    const digits = value.replace(/[^0-9]/g, '');
    const clamped = digits === '' ? '' : String(Math.min(PET_LEVEL_MAX, Number(digits)));
    const updated = { ...petLevels, [tab]: clamped };
    setPetLevels(updated);
    AsyncStorage.setItem(PET_LEVEL_KEY, JSON.stringify(updated)).catch(() => {});
  };

  const setBond = async (name: string, value: number) => {
    const updated = { ...bonds, [name]: value };
    setBonds(updated);
    try {
      await AsyncStorage.setItem(BONDS_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const setAction = async (name: string, actionKey: string, value: number) => {
    const mapKey = `${name}::${actionKey}`;
    const current = actions[mapKey] || 0;
    const nextValue = value === current ? 0 : value;
    const updated = { ...actions, [mapKey]: nextValue };
    setActions(updated);
    try {
      await AsyncStorage.setItem(ACTIONS_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const saveFeeding = async (updated: Record<string, FeedingEntry[]>) => {
    setFeeding(updated);
    try {
      await AsyncStorage.setItem(FEEDING_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const addFeedingEntry = (name: string) => {
    if (!foodInput.trim()) return;
    const current = feeding[name] || [];
    saveFeeding({ ...feeding, [name]: [...current, { text: foodInput.trim(), favorite: false, disliked: false }] });
    setFoodInput('');
  };

  const toggleFeedingFavorite = (name: string, index: number) => {
    const current = feeding[name] || [];
    const updatedEntries = current.map((entry, i) =>
      i === index ? { ...entry, favorite: !entry.favorite, disliked: false } : entry
    );
    saveFeeding({ ...feeding, [name]: updatedEntries });
  };

  const toggleFeedingDisliked = (name: string, index: number) => {
    const current = feeding[name] || [];
    const updatedEntries = current.map((entry, i) =>
      i === index ? { ...entry, disliked: !entry.disliked, favorite: false } : entry
    );
    saveFeeding({ ...feeding, [name]: updatedEntries });
  };

  const removeFeedingEntry = (name: string, index: number) => {
    const current = feeding[name] || [];
    saveFeeding({ ...feeding, [name]: current.filter((_, i) => i !== index) });
  };

  const savePetNames = async (updated: Record<string, string[]>) => {
    setPetNames(updated);
    try {
      await AsyncStorage.setItem(NAMES_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const setPetNameAt = (breed: string, index: number, value: string) => {
    const current = petNames[breed] || [''];
    const updatedNames = current.map((n, i) => (i === index ? value : n));
    savePetNames({ ...petNames, [breed]: updatedNames });
  };

  const addPetName = (breed: string) => {
    const current = petNames[breed] || [''];
    savePetNames({ ...petNames, [breed]: [...current, ''] });
  };

  const removePetNameAt = (breed: string, index: number) => {
    const current = petNames[breed] || [''];
    savePetNames({ ...petNames, [breed]: current.filter((_, i) => i !== index) });
  };

  const toggleTriedDish = async (name: string, dish: string) => {
    const current = triedDishes[name] || [];
    const updated = {
      ...triedDishes,
      [name]: current.includes(dish) ? current.filter((d) => d !== dish) : [...current, dish],
    };
    setTriedDishes(updated);
    try {
      await AsyncStorage.setItem(TRIED_DISHES_KEY, JSON.stringify(updated));
    } catch {
      // opslaan mislukt
    }
  };

  const items: (CatItem | DogItem)[] = tab === 'cats' ? CATS : DOGS;
  const petActions = tab === 'cats' ? CAT_ACTIONS : DOG_ACTIONS;
  const sortedItems = useMemo(() => {
    if (sortAz) return [...items].sort((a, b) => a.name.localeCompare(b.name));
    return [...items].sort((a, b) => {
      const aBonded = (bonds[a.name] || 0) > 0;
      const bBonded = (bonds[b.name] || 0) > 0;
      if (aBonded === bBonded) return 0;
      return aBonded ? -1 : 1;
    });
  }, [items, bonds, sortAz]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SeoHead path="/huisdieren" title="Dog & Cat Moments" description="Huisdieren adopteren en verzorgen in Heartopia: rassen, acties en voeding." />
      <ScreenHeader
        gradient={['#E8A0A8', '#F5C6CC']}
        icon="🐾"
        title={s.title}
        tabs={[
          { key: 'cats', label: s.cats },
          { key: 'dogs', label: s.dogs },
        ]}
        activeTab={tab}
        onTabChange={(k) => {
          setTab(k as 'cats' | 'dogs');
          setOpenName(null);
          setFoodOpenName(null);
          setFoodInput('');
          setExpandedCategory(null);
        }}
      />
      <FlatList
        data={sortedItems}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerInfo}>
            <HobbyLevelBox
              variant="card"
              language={language}
              value={petLevels[tab] ?? ''}
              max={PET_LEVEL_MAX}
              onChange={setPetLevel}
            />
            <View style={styles.infoRow}>
              <InfoCard label={s.adoptionSlots} value={tab === 'cats' ? 'Lv.1 / 2 / 5 / 7 / 9' : 'Lv.1 / 4 / 8'} />
              <InfoCard label={s.care} value={s.careValue} />
            </View>
            <Pressable style={[styles.sortToggle, sortAz && styles.sortToggleActive]} onPress={() => setSortAz(!sortAz)}>
              <Text style={[styles.sortToggleText, sortAz && styles.sortToggleTextActive]}>{s.sortAz}</Text>
            </Pressable>
            <Text style={styles.disclaimer}>{FAVORITE_FOOD_NOTE[language]}</Text>
          </View>
        }
        ListFooterComponent={
          <RelatedPages
            language={language}
            links={[
              { href: '/wilde-dieren', icon: '🦊', label: { nl: 'Wilde Dieren', en: 'Wild Animals', es: 'Animales Salvajes', pt: 'Animais Selvagens', fr: 'Animaux Sauvages', de: 'Wildtiere' }[language] },
              { href: '/wilde-ingredienten', icon: '🌿', label: { nl: 'Wilde Ingrediënten', en: 'Wild Ingredients', es: 'Ingredientes Silvestres', pt: 'Ingredientes Selvagens', fr: 'Ingrédients Sauvages', de: 'Wilde Zutaten' }[language] },
            ]}
          />
        }
        renderItem={({ item: pet }) => {
          const isOpen = openName === pet.name;
          return (
            <View style={styles.card}>
              <Pressable style={styles.cardHeader} onPress={() => setOpenName(isOpen ? null : pet.name)}>
                <View style={styles.emojiBadge}>
                  {pet.image ? (
                    <Image source={pet.image} style={styles.emojiImage} resizeMode="contain" />
                  ) : (
                    <Text style={styles.emoji}>{pet.emoji}</Text>
                  )}
                </View>
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {pet.name}
                  </Text>
                  {bonds[pet.name] > 0 && <Text style={styles.bondText}>Lv.{bonds[pet.name]}/15</Text>}
                </View>
                <Text style={styles.chevron}>{isOpen ? '⌄' : '›'}</Text>
              </Pressable>

              {isOpen && (
                <View style={styles.cardBody}>
                  {(petNames[pet.name] && petNames[pet.name].length > 0 ? petNames[pet.name] : ['']).map((petName, index) => (
                    <View key={index} style={styles.nameRow}>
                      {index === 0 && <Text style={styles.nameLabel}>{s.petNameLabel}</Text>}
                      <TextInput
                        value={petName}
                        onChangeText={(text) => setPetNameAt(pet.name, index, text)}
                        placeholder={s.petNamePlaceholder}
                        placeholderTextColor={colors.forestSoft}
                        style={[styles.nameInput, index > 0 && styles.nameInputIndented]}
                      />
                      {(petNames[pet.name]?.length || 0) > 1 && (
                        <Pressable hitSlop={8} onPress={() => removePetNameAt(pet.name, index)}>
                          <Text style={styles.foodRemoveText}>✕</Text>
                        </Pressable>
                      )}
                    </View>
                  ))}
                  <Pressable style={styles.addNameButton} onPress={() => addPetName(pet.name)}>
                    <Text style={styles.addNameButtonText}>{s.petNameAdd}</Text>
                  </Pressable>

                  <Text style={styles.mutedText}>{s.randomTraits}</Text>

                  <View style={styles.bondBox}>
                    <Text style={styles.bondBoxLabel}>{s.friendshipLevel}</Text>
                    <LevelStepper value={bonds[pet.name] || 0} max={15} onSet={(n) => setBond(pet.name, n)} />
                  </View>

                  <Pressable
                    style={styles.foodToggleRow}
                    onPress={() => setActionsOpenName(actionsOpenName === pet.name ? null : pet.name)}>
                    <Text style={styles.actionsLabel}>{s.trainedActions}</Text>
                    <View style={styles.foodToggleRight}>
                      <Text style={styles.foodCountText}>{s.feedingCount(petActions.length)}</Text>
                      <Text style={styles.chevron}>{actionsOpenName === pet.name ? '⌄' : '›'}</Text>
                    </View>
                  </Pressable>

                  {actionsOpenName === pet.name && (
                    <View style={styles.actionsList}>
                      {petActions.map((action) => {
                        const mapKey = `${pet.name}::${action.key}`;
                        return (
                          <View key={action.key} style={styles.actionRow}>
                            <Text style={styles.actionLabel} numberOfLines={1}>
                              {action.label}
                            </Text>
                            <StarRow value={actions[mapKey] || 0} onSet={(n) => setAction(pet.name, action.key, n)} />
                          </View>
                        );
                      })}
                    </View>
                  )}

                  <Pressable
                    style={styles.foodToggleRow}
                    onPress={() => {
                      setFoodOpenName(foodOpenName === pet.name ? null : pet.name);
                      setFoodInput('');
                      setExpandedCategory(null);
                    }}>
                    <Text style={styles.actionsLabel}>{s.feedingList}</Text>
                    <View style={styles.foodToggleRight}>
                      <Text style={styles.foodCountText}>{s.feedingCount((feeding[pet.name] || []).length)}</Text>
                      <Text style={styles.chevron}>{foodOpenName === pet.name ? '⌄' : '›'}</Text>
                    </View>
                  </Pressable>

                  {foodOpenName === pet.name && (
                    <View style={styles.foodSection}>
                      <Text style={styles.mutedText}>{s.feedingHint}</Text>

                      <View style={styles.foodAddRow}>
                        <TextInput
                          value={foodInput}
                          onChangeText={setFoodInput}
                          onSubmitEditing={() => addFeedingEntry(pet.name)}
                          placeholder={s.feedingPlaceholder}
                          placeholderTextColor={colors.forestSoft}
                          style={styles.foodInput}
                        />
                        <Pressable style={styles.foodAddButton} onPress={() => addFeedingEntry(pet.name)}>
                          <Text style={styles.foodAddButtonText}>{s.feedingAdd}</Text>
                        </Pressable>
                      </View>

                      {(feeding[pet.name] || []).length === 0 ? (
                        <Text style={styles.mutedText}>{s.feedingEmpty}</Text>
                      ) : (
                        <View style={styles.actionsList}>
                          {(feeding[pet.name] || []).map((entry, index) => (
                            <View key={`${entry.text}-${index}`} style={styles.foodRow}>
                              <Pressable hitSlop={8} onPress={() => toggleFeedingFavorite(pet.name, index)}>
                                <Text style={styles.heartIcon}>{entry.favorite ? '❤️' : '🤍'}</Text>
                              </Pressable>
                              <Pressable hitSlop={8} onPress={() => toggleFeedingDisliked(pet.name, index)}>
                                <Text style={[styles.crossIcon, entry.disliked && styles.crossIconActive]}>✕</Text>
                              </Pressable>
                              <Text style={styles.foodLabel} numberOfLines={1}>
                                {entry.text}
                              </Text>
                              <Pressable hitSlop={8} onPress={() => removeFeedingEntry(pet.name, index)}>
                                <Text style={styles.foodRemoveText}>✕</Text>
                              </Pressable>
                            </View>
                          ))}
                        </View>
                      )}

                      <Text style={[styles.mutedText, styles.triedIntro]}>{s.triedHint}</Text>

                      {TRIED_ITEMS.map((category) => {
                        const isCategoryOpen = expandedCategory === category.label;
                        return (
                          <View key={category.label}>
                            <Pressable
                              style={styles.foodToggleRow}
                              onPress={() => setExpandedCategory(isCategoryOpen ? null : category.label)}>
                              <Text style={styles.triedToggleText}>{category.label}</Text>
                              <View style={styles.foodToggleRight}>
                                <Text style={styles.foodCountText}>{s.feedingCount(category.items.length)}</Text>
                                <Text style={styles.chevron}>{isCategoryOpen ? '⌄' : '›'}</Text>
                              </View>
                            </Pressable>

                            {isCategoryOpen && (
                              <View style={styles.triedSection}>
                                {category.items.map((food) => {
                                  const tried = (triedDishes[pet.name] || []).includes(food.name);
                                  return (
                                    <Pressable
                                      key={food.name}
                                      style={styles.triedRow}
                                      onPress={() => toggleTriedDish(pet.name, food.name)}>
                                      <View style={[styles.checkbox, tried && styles.checkboxActive]}>
                                        {tried && <Text style={styles.checkmark}>✓</Text>}
                                      </View>
                                      <Text style={styles.triedLabel} numberOfLines={1}>
                                        {food.emoji} {food.name}
                                      </Text>
                                    </Pressable>
                                  );
                                })}
                              </View>
                            )}
                          </View>
                        );
                      })}
                    </View>
                  )}
                </View>
              )}
            </View>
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
    headerInfo: { marginBottom: 10, gap: 8 },
    infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    disclaimer: { padding: 12, borderRadius: 12, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, color: c.forestSoft, fontSize: 11 },
    sortToggle: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: c.chipBg },
    sortToggleActive: { backgroundColor: c.coral },
    sortToggleText: { fontSize: 11, fontWeight: '700', color: c.skyDark },
    sortToggleTextActive: { color: '#FFFFFF' },
    card: { backgroundColor: c.card, borderRadius: 16, borderWidth: 1, borderColor: c.line, overflow: 'hidden', marginBottom: 10 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
    emojiBadge: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.iconBg, alignItems: 'center', justifyContent: 'center' },
    emoji: { fontSize: 20 },
    emojiImage: { width: 34, height: 34 },
    cardText: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: '600', color: c.forest },
    bondText: { fontSize: 12, fontWeight: '700', color: c.yellow, marginTop: 2 },
    chevron: { fontSize: 18, color: c.forestSoft },
    cardBody: { paddingHorizontal: 14, paddingBottom: 14 },
    mutedText: { fontSize: 12, color: c.forestSoft },
    bondBox: { marginTop: 10, padding: 10, borderRadius: 10, backgroundColor: c.disclaimerBg, borderWidth: 1, borderColor: c.disclaimerBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    bondBoxLabel: { fontSize: 12, fontWeight: '700', color: c.forest },
    actionsLabel: { fontSize: 12, fontWeight: '700', color: c.forest, marginTop: 12, marginBottom: 6 },
    actionsList: { gap: 6 },
    actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 8, borderRadius: 8, backgroundColor: c.surfaceSoft, gap: 8 },
    actionLabel: { flex: 1, fontSize: 12, color: c.forestSoft },
    foodToggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
    foodToggleRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    foodCountText: { fontSize: 11, fontWeight: '700', color: c.forestSoft },
    foodSection: { marginTop: 6, gap: 8 },
    foodAddRow: { flexDirection: 'row', gap: 6 },
    foodInput: { flex: 1, borderWidth: 1, borderColor: c.line, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7, fontSize: 12, color: c.forest, backgroundColor: c.card },
    foodAddButton: { paddingHorizontal: 12, borderRadius: 10, backgroundColor: c.coral, alignItems: 'center', justifyContent: 'center' },
    foodAddButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
    foodRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderRadius: 8, backgroundColor: c.surfaceSoft },
    heartIcon: { fontSize: 15 },
    crossIcon: { fontSize: 15, fontWeight: '700', color: c.line },
    crossIconActive: { color: c.coralDark },
    foodLabel: { flex: 1, fontSize: 12, color: c.forest },
    foodRemoveText: { fontSize: 13, color: c.forestSoft },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
    nameLabel: { fontSize: 12, fontWeight: '700', color: c.forest, width: 40 },
    nameInput: { flex: 1, borderWidth: 1, borderColor: c.line, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7, fontSize: 13, color: c.forest, backgroundColor: c.card },
    nameInputIndented: { marginLeft: 48 },
    addNameButton: { alignSelf: 'flex-start', marginBottom: 10 },
    addNameButtonText: { fontSize: 12, fontWeight: '700', color: c.coral },
    triedToggleText: { fontSize: 12, fontWeight: '700', color: c.forest },
    triedIntro: { marginTop: 10 },
    triedSection: { marginTop: 6, gap: 8, marginBottom: 4 },
    triedRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderRadius: 8, backgroundColor: c.surfaceSoft },
    triedLabel: { flex: 1, fontSize: 12, color: c.forest },
    checkbox: { width: 20, height: 20, borderRadius: 6, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, alignItems: 'center', justifyContent: 'center' },
    checkboxActive: { backgroundColor: c.yellow, borderColor: c.yellow },
    checkmark: { fontSize: 12, color: '#FFFFFF', fontWeight: '700' },
  });
}

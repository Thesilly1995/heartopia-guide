import { useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { useLanguage } from '@/hooks/use-language';

export interface ForagedItem {
  name: string;
  spot: string;
  sellPrice: string;
  energy: string;
  emoji: string;
  /** Eigen illustratie i.p.v. het emoji-icoon, zie WILD_FRUIT_IMAGES hieronder — nog niet voor elk item aanwezig. */
  image?: ImageSourcePropType;
}

interface ForagedRaw {
  nameNl: string;
  nameEn: string;
  nameEs: string;
  namePt: string;
  nameFr: string;
  nameDe: string;
  spotNl: string;
  spotEn: string;
  spotEs: string;
  spotPt: string;
  sellPrice: string;
  energy: string;
  emoji: string;
}

const WILD_FRUIT_RAW: ForagedRaw[] = [
  { nameNl: "Appel", nameEn: "Apple", nameEs: "Manzana", namePt: "Maçã", nameFr: "Pomme", nameDe: "Apfel", spotNl: "Thuisfront: Noord & Oost", spotEn: "Home front: North & East", spotEs: "Frente del hogar: Norte y Este", spotPt: "Frente da casa: Norte e Leste", sellPrice: "28 🪙", energy: "+8", emoji: "🍎" },
  { nameNl: "Mandarijn", nameEn: "Mandarin", nameEs: "Mandarina", namePt: "Tangerina", nameFr: "Mandarine", nameDe: "Mandarine", spotNl: "Thuisfront: West & Noord", spotEn: "Home front: West & North", spotEs: "Frente del hogar: Oeste y Norte", spotPt: "Frente da casa: Oeste e Norte", sellPrice: "28 🪙", energy: "+8", emoji: "🍊" },
  { nameNl: "Bosbes", nameEn: "Blueberry", nameEs: "Arándano", namePt: "Mirtilo", nameFr: "Myrtille", nameDe: "Heidelbeere", spotNl: "Thuisfront: West, Noord & Oost", spotEn: "Home front: West, North & East", spotEs: "Frente del hogar: Oeste, Norte y Este", spotPt: "Frente da casa: Oeste, Norte e Leste", sellPrice: "16 🪙", energy: "+5", emoji: "🫐" },
  { nameNl: "Framboos", nameEn: "Raspberry", nameEs: "Frambuesa", namePt: "Framboesa", nameFr: "Framboise", nameDe: "Himbeere", spotNl: "Thuisfront: West", spotEn: "Home front: West", spotEs: "Frente del hogar: Oeste", spotPt: "Frente da casa: Oeste", sellPrice: "26 🪙", energy: "+7", emoji: "🍓" },
];

const WILD_FRUIT_IMAGES: Record<string, ImageSourcePropType> = {
  Apple: require('@/assets/images/wild-fruit/apple.png'),
  Mandarin: require('@/assets/images/wild-fruit/mandarin.png'),
  Blueberry: require('@/assets/images/wild-fruit/blueberry.png'),
  Raspberry: require('@/assets/images/wild-fruit/raspberry.png'),
};

/** Bevestigd door de gebruiker (in-game gecheckt, sep 2026): de enige wilde vrucht die honden lusten — voor de voedingslijst bij Dog & Cat Moments. Katten eten geen wilde vruchten. */
const DOG_SAFE_WILD_FRUIT_NAMES_EN = ['Apple'];

export function useDogSafeWildFruit(): { name: string; emoji: string }[] {
  const { language } = useLanguage();
  return useMemo(
    () =>
      WILD_FRUIT_RAW.filter((r) => DOG_SAFE_WILD_FRUIT_NAMES_EN.includes(r.nameEn)).map((r) => ({
        name: language === 'es' ? r.nameEs : language === 'pt' ? r.namePt : language === 'fr' ? r.nameFr : language === 'de' ? r.nameDe : language === 'en' ? r.nameEn : r.nameNl,
        emoji: r.emoji,
      })),
    [language]
  );
}

export function useWildFruit(): ForagedItem[] {
  const { language } = useLanguage();
  return useMemo(
    () =>
      WILD_FRUIT_RAW.map((r) => ({
    name: language === 'es' ? r.nameEs : language === 'pt' ? r.namePt : language === 'fr' ? r.nameFr : language === 'de' ? r.nameDe : language === 'en' ? r.nameEn : r.nameNl,
    spot: language === 'es' ? r.spotEs : language === 'pt' ? r.spotPt : r.spotEn,
    sellPrice: r.sellPrice,
    energy: r.energy,
    emoji: r.emoji,
    image: WILD_FRUIT_IMAGES[r.nameEn],
      })),
    [language]
  );
}

import { useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { useLanguage } from '@/hooks/use-language';

export interface DogItem {
  name: string;
  emoji: string;
  /** Eigen illustratie i.p.v. het emoji-icoon, zie DOG_IMAGES hieronder. */
  image?: ImageSourcePropType;
}

interface DogRaw {
  nameNl: string;
  nameEn: string;
  nameEs: string;
  namePt: string;
  nameFr: string;
  nameDe: string;
  emoji: string;
}

const DOGS_RAW: DogRaw[] = [
  { nameNl: "Poedel", nameEn: "Poodle", nameEs: "Caniche", namePt: "Poodle", nameFr: "Caniche", nameDe: "Pudel", emoji: "🐶" },
  { nameNl: "Corgi", nameEn: "Corgi", nameEs: "Corgi", namePt: "Corgi", nameFr: "Corgi", nameDe: "Corgi", emoji: "🐶" },
  { nameNl: "Husky", nameEn: "Husky", nameEs: "Husky", namePt: "Husky", nameFr: "Husky", nameDe: "Husky", emoji: "🐶" },
  { nameNl: "Shiba Inu", nameEn: "Shiba Inu", nameEs: "Shiba Inu", namePt: "Shiba Inu", nameFr: "Shiba Inu", nameDe: "Shiba Inu", emoji: "🐶" },
  { nameNl: "Golden Retriever", nameEn: "Golden Retriever", nameEs: "Golden Retriever", namePt: "Golden Retriever", nameFr: "Golden Retriever", nameDe: "Golden Retriever", emoji: "🐶" },
  { nameNl: "Dalmatiër", nameEn: "Dalmatian", nameEs: "Dálmata", namePt: "Dálmata", nameFr: "Dalmatien", nameDe: "Dalmatiner", emoji: "🐶" },
  { nameNl: "Labrador", nameEn: "Labrador", nameEs: "Labrador", namePt: "Labrador", nameFr: "Labrador", nameDe: "Labrador", emoji: "🐶" },
  { nameNl: "Duitse Herder", nameEn: "German Shepherd", nameEs: "Pastor Alemán", namePt: "Pastor Alemão", nameFr: "Berger Allemand", nameDe: "Deutscher Schäferhund", emoji: "🐶" },
  { nameNl: "Beagle", nameEn: "Beagle", nameEs: "Beagle", namePt: "Beagle", nameFr: "Beagle", nameDe: "Beagle", emoji: "🐶" },
  { nameNl: "Rottweiler", nameEn: "Rottweiler", nameEs: "Rottweiler", namePt: "Rottweiler", nameFr: "Rottweiler", nameDe: "Rottweiler", emoji: "🐶" },
  { nameNl: "Berner Sennenhond", nameEn: "Bernese Mountain Dog", nameEs: "Boyero de Berna", namePt: "Boiadeiro de Berna", nameFr: "Bouvier Bernois", nameDe: "Berner Sennenhund", emoji: "🐶" },
  { nameNl: "Plattelandshond", nameEn: "Rural Dog", nameEs: "Perro Rural", namePt: "Cão Rural", nameFr: "Chien de Campagne", nameDe: "Landhund", emoji: "🐶" },
  { nameNl: "Sledehond", nameEn: "Sled Dog", nameEs: "Perro de Trineo", namePt: "Cão de Trenó", nameFr: "Chien de Traîneau", nameDe: "Schlittenhund", emoji: "🐶" },
];

const DOG_IMAGES: Record<string, ImageSourcePropType> = {
  Poodle: require('@/assets/images/dogs/poodle.png'),
  Corgi: require('@/assets/images/dogs/corgi.png'),
  Husky: require('@/assets/images/dogs/husky.png'),
  'Shiba Inu': require('@/assets/images/dogs/shiba-inu.png'),
  'Golden Retriever': require('@/assets/images/dogs/golden-retriever.png'),
  Dalmatian: require('@/assets/images/dogs/dalmatian.png'),
  Labrador: require('@/assets/images/dogs/labrador.png'),
  'German Shepherd': require('@/assets/images/dogs/german-shepherd.png'),
  Beagle: require('@/assets/images/dogs/beagle.png'),
  Rottweiler: require('@/assets/images/dogs/rottweiler.png'),
  'Bernese Mountain Dog': require('@/assets/images/dogs/bernese-mountain-dog.png'),
  'Rural Dog': require('@/assets/images/dogs/rural-dog.png'),
  'Sled Dog': require('@/assets/images/dogs/sled-dog.png'),
};

export function useDogs(): DogItem[] {
  const { language } = useLanguage();
  return useMemo(
    () =>
      DOGS_RAW.map((r) => ({
        name: language === 'es' ? r.nameEs : language === 'pt' ? r.namePt : language === 'fr' ? r.nameFr : language === 'de' ? r.nameDe : language === 'en' ? r.nameEn : r.nameNl,
        emoji: r.emoji,
        image: DOG_IMAGES[r.nameEn],
      })),
    [language]
  );
}

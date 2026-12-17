import { useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { useLanguage } from '@/hooks/use-language';

export interface CatItem {
  name: string;
  emoji: string;
  /** Eigen illustratie i.p.v. het emoji-icoon, zie CAT_IMAGES hieronder. */
  image?: ImageSourcePropType;
}

interface CatRaw {
  nameNl: string;
  nameEn: string;
  nameEs: string;
  namePt: string;
  nameFr: string;
  nameDe: string;
  emoji: string;
}

const CATS_RAW: CatRaw[] = [
  { nameNl: "Siamees", nameEn: "Siamese", nameEs: "Siamés", namePt: "Siamês", nameFr: "Chat siamois", nameDe: "Siamkatze", emoji: "🐱" },
  { nameNl: "Blauwe Kat", nameEn: "Blue Cat", nameEs: "Gato Azul", namePt: "Gato Azul", nameFr: "Chat bleu", nameDe: "Blaue Katze", emoji: "🐱" },
  { nameNl: "Zwarte Kat", nameEn: "Black Cat", nameEs: "Gato Negro", namePt: "Gato Preto", nameFr: "Chat noir", nameDe: "Schwarze Katze", emoji: "🐱" },
  { nameNl: "Witte Kat", nameEn: "White Cat", nameEs: "Gato Blanco", namePt: "Gato Branco", nameFr: "Chat blanc", nameDe: "Weiße Katze", emoji: "🐱" },
  { nameNl: "Wasbeerkat", nameEn: "Raccoon Cat", nameEs: "Gato Mapache", namePt: "Gato Guaxinim", nameFr: "Chat raton laveur", nameDe: "Waschbärenkatze", emoji: "🐱" },
  { nameNl: "Zilveren Cyperse Kat", nameEn: "Silver Tabby", nameEs: "Atigrado Plateado", namePt: "Malhado Prateado", nameFr: "Chat cyprien argenté", nameDe: "Silberne Zypernkatze", emoji: "🐱" },
  { nameNl: "Oranje Cyperse Kat", nameEn: "Orange Tabby", nameEs: "Atigrado Naranja", namePt: "Malhado Laranja", nameFr: "Chat cyprien orange", nameDe: "Orangefarbene Zypernkatze", emoji: "🐱" },
  { nameNl: "Bruine Cyperse Kat", nameEn: "Brown Tabby", nameEs: "Atigrado Marrón", namePt: "Malhado Marrom", nameFr: "Chat cyprien brun", nameDe: "Braune Zypernkatze", emoji: "🐱" },
  { nameNl: "Lapjeskat", nameEn: "Calico", nameEs: "Gato Calicó", namePt: "Gato Calicó", nameFr: "Chat tacheté", nameDe: "Tüpfelkatze", emoji: "🐱" },
  { nameNl: "Bonte Kat", nameEn: "Piebald Cat", nameEs: "Gato Pío", namePt: "Gato Malhado", nameFr: "Chat panaché", nameDe: "Bunte Katze", emoji: "🐱" },
  { nameNl: "Pandakat", nameEn: "Panda Cat", nameEs: "Gato Panda", namePt: "Gato Panda", nameFr: "Chat pandas", nameDe: "Pandakatze", emoji: "🐱" },
  { nameNl: "Gouden Gevlekte Kat", nameEn: "Golden Spotted Cat", nameEs: "Gato Moteado Dorado", namePt: "Gato Manchado Dourado", nameFr: "Chat tacheté doré", nameDe: "Goldgefleckte Katze", emoji: "🐱" },
  { nameNl: "Schildpadkat", nameEn: "Tortoiseshell Cat", nameEs: "Gato Carey", namePt: "Gato Tartaruga", nameFr: "Chat écaille de tortue", nameDe: "Schildpattkatze", emoji: "🐱" },
  { nameNl: "Tuxedokat", nameEn: "Tuxedo Cat", nameEs: "Gato Esmoquin", namePt: "Gato Smoking", nameFr: "Chat en smoking", nameDe: "Tuxedo-Katze", emoji: "🐱" },
  { nameNl: "Gouden Britse Korthaar", nameEn: "Golden British Shorthair", nameEs: "Británico de Pelo Corto Dorado", namePt: "British Shorthair Dourado", nameFr: "British Shorthair doré", nameDe: "Goldene Britisch Kurzhaar", emoji: "🐱" },
  { nameNl: "Zilveren Britse Korthaar", nameEn: "Silver British Shorthair", nameEs: "Británico de Pelo Corto Plateado", namePt: "British Shorthair Prateado", nameFr: "British Shorthair argenté", nameDe: "Silberne Britisch Kurzhaar", emoji: "🐱" },
  { nameNl: "Klassiek Zilver Gevlekte Kat", nameEn: "Classic Silver Spotted Cat", nameEs: "Gato Plateado Moteado Clásico", namePt: "Gato Prateado Manchado Clássico", nameFr: "Chat tacheté argenté classique", nameDe: "Klassisch silbergefleckte Katze", emoji: "🐱" },
  { nameNl: "Gouden Luipaardkat", nameEn: "Golden Leopard Cat", nameEs: "Gato Leopardo Dorado", namePt: "Gato Leopardo Dourado", nameFr: "Chat léopard doré", nameDe: "Goldene Leopardenkatze", emoji: "🐱" },
  { nameNl: "Koeienkat", nameEn: "Cow Cat", nameEs: "Gato Vaca", namePt: "Gato Vaca", nameFr: "Chat vache", nameDe: "Kuh-Katze", emoji: "🐱" },
  { nameNl: "Zilver Shaded Kat", nameEn: "Silver Shaded Cat", nameEs: "Gato Plateado Sombreado", namePt: "Gato Prateado Sombreado", nameFr: "Chat argenté ombré", nameDe: "Silberschattierte Katze", emoji: "🐱" },
  { nameNl: "Oranje Makreel Cyperse Kat", nameEn: "Orange Mackerel Tabby", nameEs: "Atigrado Makrel Naranja", namePt: "Malhado Makrel Laranja", nameFr: "Chat tigré makrel orange", nameDe: "Orangefarbener Makrel-Tabby", emoji: "🐱" },
  { nameNl: "Grijze Makreel Cyperse Kat", nameEn: "Grey Mackerel Tabby", nameEs: "Atigrado Makrel Gris", namePt: "Malhado Makrel Cinza", nameFr: "Chat tigré makrel gris", nameDe: "Grauer Makrel-Tabby", emoji: "🐱" },
  { nameNl: "Goud Shaded Kat", nameEn: "Golden Shaded", nameEs: "Gato Dorado Sombreado", namePt: "Gato Dourado Sombreado", nameFr: "Chat doré ombré", nameDe: "Goldschattierte Katze", emoji: "🐱" },
  { nameNl: "Witte Cyperse Kat", nameEn: "White Tabby", nameEs: "Atigrado Blanco", namePt: "Malhado Branco", nameFr: "Chat cyprien blanc", nameDe: "Weiße Zypernkatze", emoji: "🐱" },
  { nameNl: "Oranje & Witte Kat", nameEn: "Orange & White Cat", nameEs: "Gato Naranja y Blanco", namePt: "Gato Laranja e Branco", nameFr: "Chat orange et blanc", nameDe: "Orange-weiße Katze", emoji: "🐱" },
];

const CAT_IMAGES: Record<string, ImageSourcePropType> = {
  Siamese: require('@/assets/images/cats/siamese.png'),
  'Blue Cat': require('@/assets/images/cats/blue-cat.png'),
  'Black Cat': require('@/assets/images/cats/black-cat.png'),
  'White Cat': require('@/assets/images/cats/white-cat.png'),
  'Raccoon Cat': require('@/assets/images/cats/raccoon-cat.png'),
  'Silver Tabby': require('@/assets/images/cats/silver-tabby.png'),
  'Orange Tabby': require('@/assets/images/cats/orange-tabby.png'),
  'Brown Tabby': require('@/assets/images/cats/brown-tabby.png'),
  Calico: require('@/assets/images/cats/calico.png'),
  'Piebald Cat': require('@/assets/images/cats/piebald-cat.png'),
  'Panda Cat': require('@/assets/images/cats/panda-cat.png'),
  'Golden Spotted Cat': require('@/assets/images/cats/golden-spotted-cat.png'),
  'Tortoiseshell Cat': require('@/assets/images/cats/tortoiseshell-cat.png'),
  'Tuxedo Cat': require('@/assets/images/cats/tuxedo-cat.png'),
  'Golden British Shorthair': require('@/assets/images/cats/golden-british-shorthair.png'),
  'Silver British Shorthair': require('@/assets/images/cats/silver-british-shorthair.png'),
  'Classic Silver Spotted Cat': require('@/assets/images/cats/classic-silver-spotted-cat.png'),
  'Golden Leopard Cat': require('@/assets/images/cats/golden-leopard-cat.png'),
  'Cow Cat': require('@/assets/images/cats/cow-cat.png'),
  'Silver Shaded Cat': require('@/assets/images/cats/silver-shaded-cat.png'),
  'Orange Mackerel Tabby': require('@/assets/images/cats/orange-mackerel-tabby.png'),
  'Grey Mackerel Tabby': require('@/assets/images/cats/grey-mackerel-tabby.png'),
  'Golden Shaded': require('@/assets/images/cats/golden-shaded.png'),
  'White Tabby': require('@/assets/images/cats/white-tabby.png'),
  'Orange & White Cat': require('@/assets/images/cats/orange-white-cat.png'),
};

export function useCats(): CatItem[] {
  const { language } = useLanguage();
  return useMemo(
    () =>
      CATS_RAW.map((r) => ({
        name: language === 'es' ? r.nameEs : language === 'pt' ? r.namePt : language === 'fr' ? r.nameFr : language === 'de' ? r.nameDe : language === 'en' ? r.nameEn : r.nameNl,
        emoji: r.emoji,
        image: CAT_IMAGES[r.nameEn],
      })),
    [language]
  );
}

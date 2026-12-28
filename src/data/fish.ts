import { useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';

import type { ColorKey } from '@/constants/heartopia-colors';

import { EventGroup } from '@/components/heartopia/event-groups-list';
import { useLanguage } from '@/hooks/use-language';
import { buildSightingEventGroups } from '@/lib/event-groups';
import { useRemoteContent } from '@/lib/remote-content';
import { localizeTime, localizeWeather } from '@/lib/time-weather-labels';

export interface FishItem {
  name: string;
  level: number;
  rarity: string;
  rarityColorKey: ColorKey;
  spot: string;
  watertype: string;
  time: string;
  weather: string;
  xp: number;
  emoji: string;
  /** Eigen illustratie i.p.v. het emoji-icoon, zie FISH_IMAGES hieronder — nog niet voor elke vis aanwezig. */
  image?: ImageSourcePropType;
  /** Verkoopprijs op 1★ t/m 5★ (goud) — null als nog niet bevestigd. Bron: heartopia.life/database/fish-prices. */
  sellPriceByStar: (number | null)[] | null;
}

interface FishRaw {
  nameNl: string;
  nameEn: string;
  /** Bron: heartodex.com/peces + heartodex.com/pt/peixes (community-wiki, ES/PT-vertaling). */
  nameEs: string;
  namePt: string;
  nameFr: string;
  nameDe: string;
  level: number;
  rarityNl: string;
  rarityEn: string;
  rarityColorKey: ColorKey;
  spotNl: string;
  spotEn: string;
  watertypeNl: string;
  watertypeEn: string;
  timeNl: string;
  timeEn: string;
  weatherNl: string;
  weatherEn: string;
  xp: number;
  emoji: string;
  sellPriceByStar: (number | null)[] | null;
}

const FISH_RAW: FishRaw[] = [
  { nameNl: "Barbeel", nameEn: "Barbel", nameEs: "Barbo", namePt: "Barbo", nameFr: "Barbeau", nameDe: "Barbe", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Ondiepe Rivier", spotEn: "Shallow River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [75,112,150,300,600] },
  { nameNl: "Riemvis", nameEn: "Beltfish", nameEs: "Pez sable", namePt: "Peixe Lírio", nameFr: "Poisson-sabre", nameDe: "Riemenfisch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [105,157,210,420,840] },
  { nameNl: "Alver", nameEn: "Common Bleak", nameEs: "Alburno común", namePt: "Alburno", nameFr: "Ablette", nameDe: "Ukelei", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Meer", spotEn: "Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Kopvoorn", nameEn: "Common Chub", nameEs: "Cacho europeo", namePt: "Bordalo", nameFr: "Chevaine", nameDe: "Döbel", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Meer", spotEn: "Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [75,112,150,300,600] },
  { nameNl: "Gewone Garnaal", nameEn: "Common Prawn", nameEs: "Camarón marino", namePt: "Camarão", nameFr: "Crevette commune", nameDe: "Gewöhnliche Garnele", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Gewone Marene", nameEn: "Common Whitefish", nameEs: "Coregono blanco", namePt: "Peixe Branco", nameFr: "Marène commune", nameDe: "Gewöhnliche Marene", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [105,157,210,420,840] },
  { nameNl: "Kroeskarper", nameEn: "Crucian Carp", nameEs: "Carpa cruciana", namePt: "Pimpão", nameFr: "Carassin", nameDe: "Karausche", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [75,112,150,300,600] },
  { nameNl: "Baars", nameEn: "European Perch", nameEs: "Perca de río", namePt: "Perca", nameFr: "Perche", nameDe: "Barsch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Rivier", spotEn: "River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [75,112,150,300,600] },
  { nameNl: "Spiering", nameEn: "European Smelt", nameEs: "Eperlano", namePt: "Eperlano Europeu", nameFr: "Éperlan", nameDe: "Stint", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Weidemeer", spotEn: "Meadow Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Elrits", nameEn: "Minnow", nameEs: "Piscardo", namePt: "Tanictis", nameFr: "Vairon", nameDe: "Elritze", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Rustige Rivier", spotEn: "Tranquil River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Oosterse Garnaal", nameEn: "Oriental Shrimp", nameEs: "Camarón azul", namePt: "Camarão Carnudo", nameFr: "Crevette orientale", nameDe: "Orientalische Garnele", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Rivier", spotEn: "River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Sardine", nameEn: "Sardine", nameEs: "Sardina", namePt: "Sardinha", nameFr: "Sardine", nameDe: "Sardine", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oceaan", spotEn: "Ocean", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Horsmakreel", nameEn: "Scad", nameEs: "Jurel japonés", namePt: "Carapau Japonês", nameFr: "Chinchard du Japon", nameDe: "Japanischer Stöcker", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Schneider (Alandblei)", nameEn: "Schneider", nameEs: "Alburno binaculado", namePt: "Albete", nameFr: "Spirlin", nameDe: "Schneider", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Zeebaars", nameEn: "Sea Bass", nameEs: "Lubina marina", namePt: "Robalo", nameFr: "Bar", nameDe: "Seebarsch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oceaan", spotEn: "Ocean", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Zeedoornbaars", nameEn: "Sea Stickleback", nameEs: "Espinoso de mar", namePt: "Peixe-espinho", nameFr: "Épinoche de mer", nameDe: "Seestichling", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Zeepaardje", nameEn: "Seahorse", nameEs: "Caballito de mar", namePt: "Cavalo-marinho", nameFr: "Hippocampe", nameDe: "Seepferdchen", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag", timeEn: "Night / Dawn / Day", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Boniter (Tonijn)", nameEn: "Skipjack Tuna", nameEs: "Listado", namePt: "Gaiado", nameFr: "Bonite à ventre rayé", nameDe: "Bonito (Thunfisch)", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oceaan", spotEn: "Ocean", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [210,315,420,840,1680] },
  { nameNl: "Kroeskarper-modderkruiper", nameEn: "Spined Loach", nameEs: "Locha moteada", namePt: "Verdemã", nameFr: "Loche de rivière", nameDe: "Steinbeißer", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Reuzenboomrivier", spotEn: "Giantwood River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Gestreepte Mul", nameEn: "Striped Red Mullet", nameEs: "Salmonete listado", namePt: "Salmonete", nameFr: "Rouget-barbet de roche", nameDe: "Gestreifter Meerbarbe", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Zeelt", nameEn: "Tench", nameEs: "Tenca", namePt: "Tenca", nameFr: "Tanche", nameDe: "Schleie", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 1, rarityColorKey: "forestSoft", xp: 10, emoji: "🐠", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Zeeduivel", nameEn: "Anglerfish", nameEs: "Pez Rape", namePt: "Tamboril", nameFr: "Lotte", nameDe: "Seeteufel", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 2, rarityColorKey: "forestSoft", xp: 15, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Atlantische Dwerginktvis", nameEn: "Atlantic Pygmy Octopus", nameEs: "Pulpo pigmeo del atlántico", namePt: "Polvo-anão-atlântico", nameFr: "Poulpe nain de l'Atlantique", nameDe: "Atlantischer Zwergkrake", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 2, rarityColorKey: "forestSoft", xp: 15, emoji: "🐟", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Gewone Inktvis", nameEn: "Common Octopus", nameEs: "Pulpo común", namePt: "Polvo-comum", nameFr: "Poulpe commun", nameDe: "Gewöhnlicher Tintenfisch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 2, rarityColorKey: "forestSoft", xp: 15, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Valse Horsmakreel", nameEn: "False Scad", nameEs: "Jurel real", namePt: "Charro-molar", nameFr: "Faux maquereau", nameDe: "Falsche Stöcker", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 2, rarityColorKey: "forestSoft", xp: 15, emoji: "🐟", sellPriceByStar: [155,310,620,1240,null] },
  { nameNl: "Steengrondel", nameEn: "Stone Loach", nameEs: "Locha china", namePt: "Triplophysa", nameFr: "Gobie de roche", nameDe: "Bachschmerle", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 2, rarityColorKey: "forestSoft", xp: 15, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Atlantische Zalm", nameEn: "Atlantic Salmon", nameEs: "Salmón del atlántico", namePt: "Salmão Atlântico", nameFr: "Saumon de l'Atlantique", nameDe: "Atlantischer Lachs", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Overdag / Avond", timeEn: "Night / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐟", sellPriceByStar: [155,232,310,620,1240] },
  { nameNl: "Clownvis", nameEn: "Clownfish", nameEs: "Pez payaso", namePt: "Peixe-palhaço", nameFr: "Poisson-clown", nameDe: "Clownfisch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐟", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Eetbare Kikker", nameEn: "Edible Frog", nameEs: "Rana europea", namePt: "Rã Europeia", nameFr: "Grenouille comestible", nameDe: "Essbarer Frosch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Meer", spotEn: "Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐠", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Europese Rivierkreeft", nameEn: "European Crayfish", nameEs: "Cigala noruega", namePt: "Lagostim Nórdico", nameFr: "Écrevisse d'Europe", nameDe: "Edelkrebs", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Avond", timeEn: "Night / Dawn / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Heremietkreeft", nameEn: "Hermit Crab", nameEs: "Cangrejo ermitaño", namePt: "Ermitão", nameFr: "Crabe ermite", nameDe: "Eremitenkrebs", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐟", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Modderzonnebaars", nameEn: "Mud Sunfish", nameEs: "Pez luna de lodo", namePt: "Peixe-sol", nameFr: "Perche de vase", nameDe: "Schlammbarsch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Pos", nameEn: "Ruffe", nameEs: "Perca ruffe", namePt: "Acerina Eurasiana", nameFr: "Grémille", nameDe: "Kaulbarsch", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Streber", nameEn: "Streber", nameEs: "Perca dorada manchada", namePt: "Zingel Streber", nameFr: "Streber", nameDe: "Streber", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Rozerivier", spotEn: "Rosy River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐟", sellPriceByStar: [50,75,100,200,400] },
  { nameNl: "Kikkervisje", nameEn: "Tadpole", nameEs: "Renacuajo", namePt: "Girino", nameFr: "Têtard", nameDe: "Kaulquappe", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Tilapia", nameEn: "Tilapia", nameEs: "Tilapia", namePt: "Tilápia", nameFr: "Tilapia", nameDe: "Tilapia", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Rivier", spotEn: "River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Snoekbaars", nameEn: "Zander", nameEs: "Lucioperca", namePt: "Zander", nameFr: "Sandre", nameDe: "Zander", rarityNl: "Gewoon", rarityEn: "Common", spotNl: "Reuzenboomrivier", spotEn: "Giantwood River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 3, rarityColorKey: "forestSoft", xp: 20, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Kwabaal", nameEn: "Burbot", nameEs: "Lota", namePt: "Lota-do-rio", nameFr: "Lot", nameDe: "Quappe", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Rustige Rivier", spotEn: "Tranquil River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Vlinderkoi", nameEn: "Butterfly Koi", nameEs: "Carpa mariposa", namePt: "Koi Borboleta", nameFr: "Koi papillon", nameDe: "Schmetterlingskoi", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Weidemeer", spotEn: "Meadow Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐠", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Karper", nameEn: "Common Carp", nameEs: "Carpa Europea", namePt: "Carpa-comum", nameFr: "Carpe", nameDe: "Karpfen", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Rozerivier", spotEn: "Rosy River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Schol", nameEn: "European Plaice", nameEs: "Platija europea", namePt: "Linguado Europeu", nameFr: "Plie", nameDe: "Scholle", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Grondel", nameEn: "Goby", nameEs: "Pez Gobio", namePt: "Peixe Gobídeo", nameFr: "Gobie", nameDe: "Grundel", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Grootbekbaars", nameEn: "Largemouth Bass", nameEs: "Lobina de Florida", namePt: "Achigã", nameFr: "Perche à grande bouche", nameDe: "Großmaulbarsch", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐠", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Mossel", nameEn: "Mussel", nameEs: "Mejillón", namePt: "Mexilhão", nameFr: "Moule", nameDe: "Miesmuschel", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Konijnvis", nameEn: "Rabbit Fish", nameEs: "Quimera del Atlántico", namePt: "Quimera Monstruosa", nameFr: "Poisson-lapin", nameDe: "Kaninchenfisch", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Oceaan", spotEn: "Ocean", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Roodbuikpiranha", nameEn: "Red-Bellied Piranha", nameEs: "Piraña de vientre rojo", namePt: "Piranha-vermelha", nameFr: "Piranha à ventre rouge", nameDe: "Rotbauch-Piranha", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Reuzenboomrivier", spotEn: "Giantwood River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Rivierkrab", nameEn: "River Crab", nameEs: "Cangrejo de arroyo", namePt: "Caranguejo de Riacho", nameFr: "Crabe de rivière", nameDe: "Flusskrabbe", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐠", sellPriceByStar: [100,150,200,400,800] },
  { nameNl: "Tarbot", nameEn: "Turbot", nameEs: "Rodaballo", namePt: "Pregado", nameFr: "Turbot", nameDe: "Steinbutt", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 4, rarityColorKey: "skyDark", xp: 25, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Atlantische Makreel", nameEn: "Atlantic Mackerel", nameEs: "Caballa", namePt: "Sarda Atlântica", nameFr: "Maquereau de l'Atlantique", nameDe: "Atlantische Makrele", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 5, rarityColorKey: "skyDark", xp: 30, emoji: "🐟", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Ruisvoorn", nameEn: "Common Rudd", nameEs: "Rutilo", namePt: "Rudd", nameFr: "Gardon", nameDe: "Rotfeder", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 5, rarityColorKey: "skyDark", xp: 30, emoji: "🐠", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Europese Vliegende Inktvis", nameEn: "European Flying Squid", nameEs: "Calamar volador europeo", namePt: "Lula Europeia", nameFr: "Calamar volant européen", nameDe: "Europäischer Fliegender Tintenfisch", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 5, rarityColorKey: "skyDark", xp: 30, emoji: "🐟", sellPriceByStar: [320,480,640,1280,2560] },
  { nameNl: "Europese Kreeft", nameEn: "European Lobster", nameEs: "Langosta europea", namePt: "Lavagante", nameFr: "Homard européen", nameDe: "Europäischer Hummer", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 5, rarityColorKey: "skyDark", xp: 30, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Zoetwaterslijmvis", nameEn: "Freshwater Blenny", nameEs: "Blénido de río", namePt: "Blênio", nameFr: "Poisson-limace d'eau douce", nameDe: "Süßwasser-Schleimfisch", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Rozerivier", spotEn: "Rosy River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 5, rarityColorKey: "skyDark", xp: 30, emoji: "🐟", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Forel", nameEn: "Trout", nameEs: "Trucha", namePt: "Truta", nameFr: "Truite", nameDe: "Forelle", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Weidemeer", spotEn: "Meadow Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 5, rarityColorKey: "skyDark", xp: 30, emoji: "🐠", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Hondszalm", nameEn: "Chum Salmon", nameEs: "Salmón Keta", namePt: "Salmão Keta", nameFr: "Saumon kéta", nameDe: "Hundslachs", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Rustige Rivier", spotEn: "Tranquil River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 6, rarityColorKey: "skyDark", xp: 35, emoji: "🐟", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Vlagzalm", nameEn: "Grayling", nameEs: "Tímalo", namePt: "Peixe-sombra", nameFr: "Ombre commun", nameDe: "Äsche", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 6, rarityColorKey: "skyDark", xp: 35, emoji: "🐠", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Grote Parelmossel", nameEn: "Large Pearl Mussel", nameEs: "Almeja de perla gigante", namePt: "Mexilhão Perlífero Grande", nameFr: "Grande moule perlière", nameDe: "Große Perlmuschel", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 6, rarityColorKey: "skyDark", xp: 35, emoji: "🐠", sellPriceByStar: [380,570,760,1520,3040] },
  { nameNl: "Spreeuwenhaai", nameEn: "Nursehound", nameEs: "Pintarroja", namePt: "Tubarão-ama", nameFr: "Grande roussette", nameDe: "Großgefleckter Katzenhai", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 6, rarityColorKey: "skyDark", xp: 35, emoji: "🐟", sellPriceByStar: [535,802,1070,2140,4280] },
  { nameNl: "Kogelvis", nameEn: "Pufferfish", nameEs: "Pez globo de río", namePt: "Baiacu", nameFr: "Poisson-globe", nameDe: "Kugelfisch", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 6, rarityColorKey: "skyDark", xp: 35, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Rode Poon", nameEn: "Tub Gurnard", nameEs: "Pez Rubio", namePt: "Cabra-cabaço", nameFr: "Grondin perlon", nameDe: "Roter Knurrhahn", rarityNl: "Zeldzaam", rarityEn: "Rare", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 6, rarityColorKey: "skyDark", xp: 35, emoji: "🐟", sellPriceByStar: [380,570,760,1520,3040] },
  { nameNl: "Zwartvlekbrasem", nameEn: "Blackspot Seabream", nameEs: "Besugo Negro", namePt: "Goraz", nameFr: "Brème à taches noires", nameDe: "Schwarzfleck-Brassen", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 7, rarityColorKey: "coralDark", xp: 40, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Paling", nameEn: "European Eel", nameEs: "Anguila Europea", namePt: "Enguia-europeia", nameFr: "Anguille", nameDe: "Aal", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 7, rarityColorKey: "coralDark", xp: 40, emoji: "🐟", sellPriceByStar: [380,570,760,1520,3040] },
  { nameNl: "Reuzenriemvis", nameEn: "Giant Oarfish", nameEs: "Pez Remo Gigante", namePt: "Peixe-remo", nameFr: "Poisson-corde géant", nameDe: "Riesen-Gürtelbarsch", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 7, rarityColorKey: "coralDark", xp: 40, emoji: "🐟", sellPriceByStar: [535,1070,2140,4280,null] },
  { nameNl: "Middellandse Zee Eierlegger", nameEn: "Mediterranean Killifish", nameEs: "Killi rayado", namePt: "Killifish Listrado", nameFr: "Poisson-œuf de la Méditerranée", nameDe: "Mittelmeer-Eierleger", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Overdag / Avond", timeEn: "Night / Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 7, rarityColorKey: "coralDark", xp: 40, emoji: "🐠", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Gevlekte Rivierdonderpad", nameEn: "Mottled Sculpin", nameEs: "Pez Sculpin", namePt: "Cottidae", nameFr: "Chabot tacheté", nameDe: "Gefleckte Groppe", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 7, rarityColorKey: "coralDark", xp: 40, emoji: "🐠", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Driedoornige Stekelbaars", nameEn: "Three-Spined Stickleback", nameEs: "Pez espinoso de tres espinas", namePt: "Esgana-gato", nameFr: "Éperlan à trois épines", nameDe: "Dreistachliger Stichling", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Ondiepe Rivier", spotEn: "Shallow River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 7, rarityColorKey: "coralDark", xp: 40, emoji: "🐟", sellPriceByStar: [150,225,300,600,1200] },
  { nameNl: "Blauwe Europese Rivierkreeft", nameEn: "Blue European Crayfish", nameEs: "Cigala Azul Nórdica", namePt: "Lagostim Nórdico Azul", nameFr: "Écrevisse bleue européenne", nameDe: "Blauer europäischer Flusskrebs", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 8, rarityColorKey: "coralDark", xp: 45, emoji: "🐠", sellPriceByStar: [250,375,500,1000,2000] },
  { nameNl: "Europese Hondsvis", nameEn: "European Mudminnow", nameEs: "Umbra Krameri", namePt: "Umbra krameri", nameFr: "Poisson-chien européen", nameDe: "Europäischer Hundsfisch", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend", timeEn: "Night / Dawn", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 8, rarityColorKey: "coralDark", xp: 45, emoji: "🐠", sellPriceByStar: [250,375,500,1000,2000] },
  { nameNl: "Gouden Koningskrab", nameEn: "Golden King Crab", nameEs: "Cangrejo rey de oro", namePt: "Caranguejo-real Dourado", nameFr: "Crabe royal doré", nameDe: "Goldkönigskrabbe", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 8, rarityColorKey: "coralDark", xp: 45, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Goudvis", nameEn: "Goldfish", nameEs: "Pez Dorado", namePt: "Peixinho-dourado", nameFr: "Poisson rouge", nameDe: "Goldfisch", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Weidemeer", spotEn: "Meadow Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 8, rarityColorKey: "coralDark", xp: 45, emoji: "🐠", sellPriceByStar: [250,375,500,1000,2000] },
  { nameNl: "Schelvis", nameEn: "Haddock", nameEs: "Eglefino", namePt: "Eglefim", nameFr: "Églefin", nameDe: "Schellfisch", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Overdag / Avond", timeEn: "Night / Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 8, rarityColorKey: "coralDark", xp: 45, emoji: "🐟", sellPriceByStar: [230,345,460,920,1840] },
  { nameNl: "Koningskrab", nameEn: "King Crab", nameEs: "Cangrejo Real", namePt: "Caranguejo-real", nameFr: "Crabe royal", nameDe: "Königskrabbe", rarityNl: "Episch", rarityEn: "Epic", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 8, rarityColorKey: "coralDark", xp: 45, emoji: "🐟", sellPriceByStar: [535,802,1070,2140,4280] },
  { nameNl: "Blauwvintonijn", nameEn: "Bluefin Tuna", nameEs: "Atún aleta azul", namePt: "Atum-do-sul", nameFr: "Thon rouge", nameDe: "Blauflossen-Thunfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 9, rarityColorKey: "yellow", xp: 50, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Huchen", nameEn: "Huchen", nameEs: "Salmón de Danubio", namePt: "Hucho", nameFr: "Huchon", nameDe: "Huchen", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Reuzenboomrivier", spotEn: "Giantwood River", watertypeNl: "Rivier", watertypeEn: "River", timeNl: "'s Nachts / Overdag / Avond", timeEn: "Night / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 9, rarityColorKey: "yellow", xp: 50, emoji: "🐟", sellPriceByStar: [380,570,760,1520,3040] },
  { nameNl: "Maanvis", nameEn: "Moonfish", nameEs: "Opah", namePt: "Peixe-cravo", nameFr: "Poisson-lune", nameDe: "Mondfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 9, rarityColorKey: "yellow", xp: 50, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Snoek", nameEn: "Northern Pike", nameEs: "Lucio del norte", namePt: "Lúcio", nameFr: "Brochet", nameDe: "Hecht", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 9, rarityColorKey: "yellow", xp: 50, emoji: "🐠", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Maanvis (Oceaan)", nameEn: "Ocean Sunfish", nameEs: "Pez Luna", namePt: "Peixe-lua", nameFr: "Poisson-lune (océanique)", nameDe: "Mondfisch (Ozean)", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend", timeEn: "Night / Dawn", weatherNl: "Zonnig / Regen / Regenboog", weatherEn: "Sunny / Rainy / Rainbow", level: 9, rarityColorKey: "yellow", xp: 50, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Zonnebaars", nameEn: "Pumpkinseed", nameEs: "Pez Sol Jorobado", namePt: "Perca-sol", nameFr: "Perche soleil", nameDe: "Sonnenbarsch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 9, rarityColorKey: "yellow", xp: 50, emoji: "🐠", sellPriceByStar: [250,375,500,1000,2000] },
  { nameNl: "Poolzalm", nameEn: "Arctic Char", nameEs: "Trucha Ártica", namePt: "Salvelino-ártico", nameFr: "Saumon polaire", nameDe: "Polarforelle", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Regen / Regenboog", weatherEn: "Rainy / Rainbow", level: 10, rarityColorKey: "yellow", xp: 55, emoji: "🐠", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Blauwkieuwbaars", nameEn: "Bluegill", nameEs: "Pez Sol Agalla Azul", namePt: "Guelra-azul", nameFr: "Perche à branchies bleues", nameDe: "Blaukiemenbarsch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 10, rarityColorKey: "yellow", xp: 55, emoji: "🐠", sellPriceByStar: [395,592,790,1580,3160] },
  { nameNl: "Kortvinmakohaai", nameEn: "Shortfin Mako Shark", nameEs: "Tiburón Mako", namePt: "Tubarão-mako", nameFr: "Requin mako à nageoires courtes", nameDe: "Kurzflossenmako", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 10, rarityColorKey: "yellow", xp: 55, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Gladde Hamerhaai", nameEn: "Smooth Hammerhead", nameEs: "Tiburón Martillo", namePt: "Tubarão-martelo", nameFr: "Requin-marteau lisse", nameDe: "Glatter Hammerhai", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 10, rarityColorKey: "yellow", xp: 55, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Zwaardvis", nameEn: "Swordfish", nameEs: "Pez Espada", namePt: "Espadarte", nameFr: "Espadon", nameDe: "Schwertfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 10, rarityColorKey: "yellow", xp: 55, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Meerval", nameEn: "Wels Catfish", nameEs: "Pez Gato Europeo", namePt: "Siluro", nameFr: "Silure", nameDe: "Wels", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Weidemeer", spotEn: "Meadow Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 10, rarityColorKey: "yellow", xp: 55, emoji: "🐠", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Aziatische Arowana", nameEn: "Asian Arowana", nameEs: "Arowana Dorada", namePt: "Aruanã-dourado", nameFr: "Arowana d'Asie", nameDe: "Asiatischer Arowana", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Weidemeer", spotEn: "Meadow Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Avond", timeEn: "Night / Dawn / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 11, rarityColorKey: "yellow", xp: 60, emoji: "🐠", sellPriceByStar: [395,592,790,1580,3160] },
  { nameNl: "Zwartvlek-sergeantvis", nameEn: "Blackspot Sergeant", nameEs: "Pez Damisela", namePt: "Sargento", nameFr: "Sergent à taches noires", nameDe: "Schwarzfleck-Sergeantfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 11, rarityColorKey: "yellow", xp: 60, emoji: "🐟", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Leeuwenkopgoudvis", nameEn: "Lionhead", nameEs: "Pez Dorado Cabeza de León", namePt: "Peixe-dourado-leão", nameFr: "Tête de lion", nameDe: "Löwenkopf-Goldfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Onsen Bergmeer", spotEn: "Onsen Mountain Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Ochtend / Overdag / Avond", timeEn: "Night / Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 11, rarityColorKey: "yellow", xp: 60, emoji: "🐠", sellPriceByStar: [395,592,790,1580,3160] },
  { nameNl: "Walvishaai", nameEn: "Whale Shark", nameEs: "Tiburón Ballena", namePt: "Tubarão-baleia", nameFr: "Requin-baleine", nameDe: "Walhai", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend / Avond", timeEn: "Night / Dawn / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 11, rarityColorKey: "yellow", xp: 60, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Angelvis", nameEn: "Angelfish", nameEs: "Pez Ángel", namePt: "Acará", nameFr: "Poisson-ange", nameDe: "Angelfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "'s Nachts / Avond", timeEn: "Night / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 12, rarityColorKey: "yellow", xp: 65, emoji: "🐠", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Siamese Kempvis", nameEn: "Pink Betta", nameEs: "Pez Luchador", namePt: "Betta", nameFr: "Combattant du Siam", nameDe: "Siamesischer Kampffisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Bosmeer", spotEn: "Forest Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 12, rarityColorKey: "yellow", xp: 65, emoji: "🐠", sellPriceByStar: [395,592,790,1580,3160] },
  { nameNl: "Groene Zeeschildpad", nameEn: "Green Sea Turtle", nameEs: "Tortuga Marina Verde", namePt: "Tartaruga-verde", nameFr: "Tortue verte", nameDe: "Grüne Meeresschildkröte", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 12, rarityColorKey: "yellow", xp: 65, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Goudmakreel", nameEn: "Mahi Mahi", nameEs: "Dorado", namePt: "Dourado-do-mar", nameFr: "Maquereau doré", nameDe: "Goldmakrele", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 12, rarityColorKey: "yellow", xp: 65, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Oorkwal", nameEn: "Moon Jelly", nameEs: "Medusa Aurita", namePt: "Medusa-da-lua", nameFr: "Méduse à oreilles", nameDe: "Ohrqualle", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zeevisserij-plek", spotEn: "Sea Fishing", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Overdag / Avond", timeEn: "Night / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 12, rarityColorKey: "yellow", xp: 65, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Vuurvis", nameEn: "Lionfish", nameEs: "Pez León", namePt: "Peixe-leão", nameFr: "Poisson-lion", nameDe: "Feuerfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Walviszee", spotEn: "Whale Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Ochtend", timeEn: "Night / Dawn", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 13, rarityColorKey: "yellow", xp: 70, emoji: "🐟", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Witgezicht-doktersvis", nameEn: "White-Faced Surgeonfish", nameEs: "Cirujano Aleta Amarilla", namePt: "Peixe-cirurgião", nameFr: "Poisson-chirurgien à face blanche", nameDe: "Weißgesichtiger Doktorfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Oude Zee", spotEn: "Old Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "'s Nachts / Overdag / Avond", timeEn: "Night / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 13, rarityColorKey: "yellow", xp: 70, emoji: "🐟", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Azuurblauwe Rifvis", nameEn: "Azure Demoiselle", nameEs: "Pez Damisela Azul", namePt: "Donzela-de-duas-cores", nameFr: "Poisson de récif bleu azur", nameDe: "Azurblauer Rifffisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 14, rarityColorKey: "yellow", xp: 75, emoji: "🐟", sellPriceByStar: [395,592,790,1580,3160] },
  { nameNl: "Blauw-gele Lipvis", nameEn: "Blue-and-Yellow Wrasse", nameEs: "Lennardi Wrasse", namePt: "Lennardi Wrasse", nameFr: "Poisson-lèvre bleu et jaune", nameDe: "Blau-gelber Lippfisch", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Oostzee", spotEn: "East Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Ochtend / Overdag / Avond", timeEn: "Dawn / Day / Dusk", weatherNl: "Regenboog", weatherEn: "Rainbow", level: 14, rarityColorKey: "yellow", xp: 75, emoji: "🐟", sellPriceByStar: [610,915,1220,2440,4880] },
  { nameNl: "Arapaima", nameEn: "Arapaima", nameEs: "Arapaima", namePt: "Pirarucu", nameFr: "Arapaïma", nameDe: "Arapaima", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Buitenwijkmeer", spotEn: "Suburban Lake", watertypeNl: "Meer", watertypeEn: "Lake", timeNl: "Ochtend / Overdag", timeEn: "Dawn / Day", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 15, rarityColorKey: "yellow", xp: 80, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
  { nameNl: "Mantarog", nameEn: "Manta Ray", nameEs: "Mantarraya", namePt: "Jamanta", nameFr: "Raie manta", nameDe: "Mantarochen", rarityNl: "Legendarisch", rarityEn: "Legendary", spotNl: "Zephyrzee", spotEn: "Zephyr Sea", watertypeNl: "Zee", watertypeEn: "Sea", timeNl: "Overdag / Avond", timeEn: "Day / Dusk", weatherNl: "Zonnig / Regenboog", weatherEn: "Sunny / Rainbow", level: 15, rarityColorKey: "yellow", xp: 80, emoji: "🐟", sellPriceByStar: [850,1275,1700,3400,6800] },
];

/**
 * Eigen illustraties (AI-gegenereerd door de gebruiker via Gemini, puur uit
 * tekst — geen bestaande afbeelding als input, dus auteursrechtelijk veilig),
 * transparante achtergrond. Proces: zie docs/SESSION_LOG.md ("Vissen-artwork
 * — crop/transparantie-pipeline") voor hoe nieuwe exemplaren verwerkt worden.
 * Nog niet elke vis heeft er een — ontbrekende vallen terug op het emoji-icoon.
 */
const FISH_IMAGES: Record<string, ImageSourcePropType> = {
  Angelfish: require('@/assets/images/fish/angelfish.png'),
  'Pink Betta': require('@/assets/images/fish/pink-betta.png'),
  'Green Sea Turtle': require('@/assets/images/fish/green-sea-turtle.png'),
  'Mahi Mahi': require('@/assets/images/fish/mahi-mahi.png'),
  'Moon Jelly': require('@/assets/images/fish/moon-jelly.png'),
  Lionfish: require('@/assets/images/fish/lionfish.png'),
  'White-Faced Surgeonfish': require('@/assets/images/fish/white-faced-surgeonfish.png'),
  'Azure Demoiselle': require('@/assets/images/fish/azure-demoiselle.png'),
  'Blue-and-Yellow Wrasse': require('@/assets/images/fish/blue-and-yellow-wrasse.png'),
  Arapaima: require('@/assets/images/fish/arapaima.png'),
  'Manta Ray': require('@/assets/images/fish/manta-ray.png'),
  Barbel: require('@/assets/images/fish/barbel.png'),
  Beltfish: require('@/assets/images/fish/beltfish.png'),
  'Common Bleak': require('@/assets/images/fish/common-bleak.png'),
  'Common Chub': require('@/assets/images/fish/common-chub.png'),
  'Common Prawn': require('@/assets/images/fish/common-prawn.png'),
  'Common Whitefish': require('@/assets/images/fish/common-whitefish.png'),
  'Crucian Carp': require('@/assets/images/fish/crucian-carp.png'),
  'European Perch': require('@/assets/images/fish/european-perch.png'),
  'European Smelt': require('@/assets/images/fish/european-smelt.png'),
  Minnow: require('@/assets/images/fish/minnow.png'),
  'Oriental Shrimp': require('@/assets/images/fish/oriental-shrimp.png'),
  Sardine: require('@/assets/images/fish/sardine.png'),
  Scad: require('@/assets/images/fish/scad.png'),
  Schneider: require('@/assets/images/fish/schneider.png'),
  'Sea Bass': require('@/assets/images/fish/sea-bass.png'),
  'Sea Stickleback': require('@/assets/images/fish/sea-stickleback.png'),
  Seahorse: require('@/assets/images/fish/seahorse.png'),
  'Skipjack Tuna': require('@/assets/images/fish/skipjack-tuna.png'),
  'Spined Loach': require('@/assets/images/fish/spined-loach.png'),
  'Striped Red Mullet': require('@/assets/images/fish/striped-red-mullet.png'),
  Tench: require('@/assets/images/fish/tench.png'),
  Anglerfish: require('@/assets/images/fish/anglerfish.png'),
  'Atlantic Pygmy Octopus': require('@/assets/images/fish/atlantic-pygmy-octopus.png'),
  'Common Octopus': require('@/assets/images/fish/common-octopus.png'),
  'False Scad': require('@/assets/images/fish/false-scad.png'),
  'Stone Loach': require('@/assets/images/fish/stone-loach.png'),
  'Atlantic Salmon': require('@/assets/images/fish/atlantic-salmon.png'),
  Turbot: require('@/assets/images/fish/turbot.png'),
  Clownfish: require('@/assets/images/fish/clownfish.png'),
  'Edible Frog': require('@/assets/images/fish/edible-frog.png'),
  'European Crayfish': require('@/assets/images/fish/european-crayfish.png'),
  'Hermit Crab': require('@/assets/images/fish/hermit-crab.png'),
  'Mud Sunfish': require('@/assets/images/fish/mud-sunfish.png'),
  Ruffe: require('@/assets/images/fish/ruffe.png'),
  Streber: require('@/assets/images/fish/streber.png'),
  Tadpole: require('@/assets/images/fish/tadpole.png'),
  Tilapia: require('@/assets/images/fish/tilapia.png'),
  'Red-Bellied Piranha': require('@/assets/images/fish/red-bellied-piranha.png'),
  Zander: require('@/assets/images/fish/zander.png'),
  Burbot: require('@/assets/images/fish/burbot.png'),
  'Butterfly Koi': require('@/assets/images/fish/butterfly-koi.png'),
  'Common Carp': require('@/assets/images/fish/common-carp.png'),
  'European Plaice': require('@/assets/images/fish/european-plaice.png'),
  Goby: require('@/assets/images/fish/goby.png'),
  'Largemouth Bass': require('@/assets/images/fish/largemouth-bass.png'),
  Mussel: require('@/assets/images/fish/mussel.png'),
  'Rabbit Fish': require('@/assets/images/fish/rabbit-fish.png'),
  'River Crab': require('@/assets/images/fish/river-crab.png'),
  'Arctic Char': require('@/assets/images/fish/arctic-char.png'),
  'Asian Arowana': require('@/assets/images/fish/asian-arowana.png'),
  'Atlantic Mackerel': require('@/assets/images/fish/atlantic-mackerel.png'),
  'Blackspot Seabream': require('@/assets/images/fish/blackspot-seabream.png'),
  'Blackspot Sergeant': require('@/assets/images/fish/blackspot-sergeant.png'),
  'Blue European Crayfish': require('@/assets/images/fish/blue-european-crayfish.png'),
  'Bluefin Tuna': require('@/assets/images/fish/bluefin-tuna.png'),
  Bluegill: require('@/assets/images/fish/bluegill.png'),
  'Chum Salmon': require('@/assets/images/fish/chum-salmon.png'),
  'Whale Shark': require('@/assets/images/fish/whale-shark.png'),
  'Common Rudd': require('@/assets/images/fish/common-rudd.png'),
  'European Eel': require('@/assets/images/fish/european-eel.png'),
  'European Flying Squid': require('@/assets/images/fish/european-flying-squid.png'),
  'European Lobster': require('@/assets/images/fish/european-lobster.png'),
  'European Mudminnow': require('@/assets/images/fish/european-mudminnow.png'),
  'Freshwater Blenny': require('@/assets/images/fish/freshwater-blenny.png'),
  'Giant Oarfish': require('@/assets/images/fish/giant-oarfish.png'),
  'Golden King Crab': require('@/assets/images/fish/golden-king-crab.png'),
  Goldfish: require('@/assets/images/fish/goldfish.png'),
  'Wels Catfish': require('@/assets/images/fish/wels-catfish.png'),
  'Northern Pike': require('@/assets/images/fish/northern-pike.png'),
  Nursehound: require('@/assets/images/fish/nursehound.png'),
  'Ocean Sunfish': require('@/assets/images/fish/ocean-sunfish.png'),
  Pufferfish: require('@/assets/images/fish/pufferfish.png'),
  Pumpkinseed: require('@/assets/images/fish/pumpkinseed.png'),
  'Shortfin Mako Shark': require('@/assets/images/fish/shortfin-mako-shark.png'),
  'Smooth Hammerhead': require('@/assets/images/fish/smooth-hammerhead.png'),
  Swordfish: require('@/assets/images/fish/swordfish.png'),
  'Three-Spined Stickleback': require('@/assets/images/fish/three-spined-stickleback.png'),
  Trout: require('@/assets/images/fish/trout.png'),
  Grayling: require('@/assets/images/fish/grayling.png'),
  Haddock: require('@/assets/images/fish/haddock.png'),
  Huchen: require('@/assets/images/fish/huchen.png'),
  'King Crab': require('@/assets/images/fish/king-crab.png'),
  'Large Pearl Mussel': require('@/assets/images/fish/large-pearl-mussel.png'),
  Lionhead: require('@/assets/images/fish/lionhead.png'),
  'Mediterranean Killifish': require('@/assets/images/fish/mediterranean-killifish.png'),
  Moonfish: require('@/assets/images/fish/moonfish.png'),
  'Mottled Sculpin': require('@/assets/images/fish/mottled-sculpin.png'),
  'Tub Gurnard': require('@/assets/images/fish/tub-gurnard.png'),
};

export function useFish(): FishItem[] {
  const { language } = useLanguage();
  return useMemo(
    () =>
      FISH_RAW.map((r) => ({
    image: FISH_IMAGES[r.nameEn],
    name: language === 'es' ? r.nameEs : language === 'pt' ? r.namePt : language === 'fr' ? r.nameFr : language === 'de' ? r.nameDe : language === 'en' ? r.nameEn : r.nameNl,
    rarity: r.rarityEn,
    spot: r.spotEn,
    watertype: r.watertypeEn,
    time: language === 'es' ? localizeTime(r.timeEn, 'es') : language === 'pt' ? localizeTime(r.timeEn, 'pt') : language === 'fr' ? localizeTime(r.timeEn, 'fr') : language === 'de' ? localizeTime(r.timeEn, 'de') : language === 'en' ? r.timeEn : r.timeNl,
    weather: language === 'es' ? localizeWeather(r.weatherEn, 'es') : language === 'pt' ? localizeWeather(r.weatherEn, 'pt') : language === 'fr' ? localizeWeather(r.weatherEn, 'fr') : language === 'de' ? localizeWeather(r.weatherEn, 'de') : language === 'en' ? r.weatherEn : r.weatherNl,
    level: r.level,
    rarityColorKey: r.rarityColorKey,
    xp: r.xp,
    emoji: r.emoji,
    sellPriceByStar: r.sellPriceByStar,
      })),
    [language]
  );
}

/** Bevestigd door de gebruiker (in-game gecheckt, sep 2026, + community-tracker "Heartopia Price List" van AthenaMM): vissen die katten wél lusten — voor de voedingslijst bij Dog & Cat Moments. */
const CAT_SAFE_FISH_NAMES_EN = [
  'Sardine', 'Common Chub', 'European Perch', 'Crucian Carp', 'Common Whitefish', 'Largemouth Bass',
  'Atlantic Mackerel', 'False Scad', 'Sea Bass', 'European Plaice', 'Anglerfish', 'Skipjack Tuna',
  'Nursehound', 'Atlantic Salmon', 'Bluefin Tuna', 'Swordfish', 'European Lobster',
  'Atlantic Pygmy Octopus', 'Beltfish', 'Burbot', 'Clownfish', 'Common Bleak', 'Common Octopus',
  'Common Rudd', 'European Crayfish', 'European Flying Squid', 'European Smelt', 'Goby', 'Grayling',
  'Huchen', 'Mediterranean Killifish', 'Mud Sunfish', 'Mussel', 'Oriental Shrimp', 'Pufferfish',
  'Red-Bellied Piranha', 'River Crab', 'Schneider', 'Sea Stickleback', 'Spined Loach', 'Stone Loach',
  'Striped Red Mullet', 'Tench', 'Zander',
];

export function useCatSafeFish(): { name: string; emoji: string }[] {
  const { language } = useLanguage();
  return useMemo(
    () =>
      FISH_RAW.filter((r) => CAT_SAFE_FISH_NAMES_EN.includes(r.nameEn)).map((r) => ({
        name: language === 'es' ? r.nameEs : language === 'pt' ? r.namePt : language === 'fr' ? r.nameFr : language === 'de' ? r.nameDe : language === 'en' ? r.nameEn : r.nameNl,
        emoji: r.emoji,
      })),
    [language]
  );
}

/** Vissen gegroepeerd per event (huidig event + archief) — voor de "Events"-subtab op het Vissen-scherm. */
export function useFishEventGroups(): EventGroup[] {
  const { language } = useLanguage();
  const { payload } = useRemoteContent();
  return useMemo(
    () => buildSightingEventGroups('fish', payload?.event, payload?.pastEvents, language),
    [payload, language]
  );
}

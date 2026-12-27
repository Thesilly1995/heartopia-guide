import type { ImageSourcePropType } from 'react-native';

/**
 * Illustraties voor event-exclusieve vissen/insecten/bloemen/vogels (op naam-EN),
 * gedeeld tussen het Events-scherm (huidig event, `events.tsx`) en de "Events"-
 * subtab van de hobby-catalogi (huidig + archief, `event-groups.ts`).
 */
export const EVENT_SIGHTING_IMAGES: Record<string, ImageSourcePropType> = {
  // Whimsy Business Wave (huidig event)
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

  // Night of Divination (archief)
  'Blue Sea Angel': require('@/assets/images/fish/blue-sea-angel.png'),
  'Pharaoh Cuttlefish': require('@/assets/images/fish/pharaoh-cuttlefish.png'),
  'Spineless Cuttlefish': require('@/assets/images/fish/spineless-cuttlefish.png'),
  'Golden Cuttlefish': require('@/assets/images/fish/golden-cuttlefish.png'),
  'Green Light Sea Angel': require('@/assets/images/fish/green-light-sea-angel.png'),
  'Purple Sea Angel': require('@/assets/images/fish/purple-sea-angel.png'),

  // Echo of Ancients (archief)
  'Pale Gold Garfish': require('@/assets/images/fish/pale-gold-garfish.png'),
  'Brown Garfish': require('@/assets/images/fish/brown-garfish.png'),
  'Silver Garfish': require('@/assets/images/fish/silver-garfish.png'),
  'Black Garfish': require('@/assets/images/fish/black-garfish.png'),
  'Gold Garfish': require('@/assets/images/fish/gold-garfish.png'),

  // Call of Whales (archief)
  'Japanese Flying Squid': require('@/assets/images/fish/japanese-flying-squid.png'),
  'Firefly Squid': require('@/assets/images/fish/firefly-squid.png'),
  'Sea Slug': require('@/assets/images/fish/sea-slug.png'),
  'Mandarin Fish': require('@/assets/images/fish/mandarin-fish.png'),
  'Olive Ridley Turtle': require('@/assets/images/fish/olive-ridley-turtle.png'),
  'Flatback Turtle': require('@/assets/images/fish/flatback-turtle.png'),
  Scallop: require('@/assets/images/fish/scallop.png'),
};

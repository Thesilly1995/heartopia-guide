import { HobbyListScreen } from '@/components/heartopia/hobby-list-screen';
import { SeoHead } from '@/components/heartopia/seo-head';
import { COLORS } from '@/constants/heartopia-colors';
import { useCrops } from '@/data/crops';
import { useFlowers } from '@/data/flowers';
import { useLanguage } from '@/hooks/use-language';

const BLOEMEN_KWEEKGIDS = require('@/assets/images/tips/bloemen-kweekgids.jpg');

export default function TuinierenScreen() {
  const crops = useCrops();
  const flowers = useFlowers();
  const { language } = useLanguage();
  return (
    <>
      <SeoHead path="/tuinieren" title="Tuinieren" description="Zaden, groeitijden en oogst van alle gewassen en bloemen in Heartopia." />
      <HobbyListScreen
      title={{ nl: 'Tuinieren', en: 'Gardening', es: 'Jardinería', pt: 'Jardinagem', fr: 'Jardinage', de: 'Gärtnern' }[language]}
      icon="🌱"
      gradient={[COLORS.forestSoft, COLORS.yellow]}
      storageKey="tuinieren"
      levelKey="tuinieren"
      relatedLinks={[
        { href: '/koken', icon: '🍳', label: { nl: 'Koken', en: 'Cooking', es: 'Cocinar', pt: 'Cozinhar', fr: 'Cuisine', de: 'Kochen' }[language] },
        { href: '/wilde-ingredienten', icon: '🌿', label: { nl: 'Wilde Ingrediënten', en: 'Wild Ingredients', es: 'Ingredientes Silvestres', pt: 'Ingredientes Selvagens', fr: 'Ingrédients Sauvages', de: 'Wilde Zutaten' }[language] },
      ]}
      subTabs={[
        { key: 'gewassen', label: { nl: 'Gewassen', en: 'Crops', es: 'Cultivos', pt: 'Cultivos', fr: 'Cultures', de: 'Anbauprodukte' }[language], items: crops },
        { key: 'bloemen', label: { nl: 'Bloemen', en: 'Flowers', es: 'Flores', pt: 'Flores', fr: 'Fleurs', de: 'Blumen' }[language], items: flowers },
        {
          key: 'bloemen-breeden',
          label: { nl: 'Bloemen breeden', en: 'Flower breeding', es: 'Cruce de flores', pt: 'Cruzamento de flores', fr: 'Croisement de fleurs', de: 'Blumen kreuzen' }[language],
          imageContent: { image: BLOEMEN_KWEEKGIDS, aspectRatio: 1024 / 1002, premiumLocked: true },
        },
      ]}
      />
    </>
  );
}

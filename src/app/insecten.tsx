import { eventsTabLabel, HobbyListScreen } from '@/components/heartopia/hobby-list-screen';
import { SeoHead } from '@/components/heartopia/seo-head';
import { COLORS } from '@/constants/heartopia-colors';
import { useInsectEventGroups, useInsects } from '@/data/insects';
import { useLanguage } from '@/hooks/use-language';

const ALL_TAB_LABEL = { nl: 'Alle Insecten', en: 'All Insects', es: 'Todos', pt: 'Todos', fr: 'Tous', de: 'Alle' } as const;

export default function InsectenScreen() {
  const insects = useInsects();
  const eventGroups = useInsectEventGroups();
  const { language } = useLanguage();
  return (
    <>
      <SeoHead path="/insecten" title="Insecten" description="Alle vlinders, kevers en andere insecten in Heartopia: vangplekken en tijden." />
      <HobbyListScreen
      title={{ nl: 'Insecten', en: 'Insects', es: 'Insectos', pt: 'Insetos', fr: 'Insectes', de: 'Insekten' }[language]}
      icon="🦋"
      gradient={[COLORS.forestSoft, COLORS.sky]}
      storageKey="insecten"
      levelKey="insecten"
      relatedLinks={[
        { href: '/vogels', icon: '🐦', label: { nl: 'Vogels', en: 'Birds', es: 'Aves', pt: 'Aves', fr: 'Oiseaux', de: 'Vögel' }[language] },
        { href: '/wilde-dieren', icon: '🦊', label: { nl: 'Wilde Dieren', en: 'Wild Animals', es: 'Animales Salvajes', pt: 'Animais Selvagens', fr: 'Animaux Sauvages', de: 'Wildtiere' }[language] },
      ]}
      subTabs={[
        { key: 'all', label: ALL_TAB_LABEL[language], items: insects },
        { key: 'events', label: eventsTabLabel(language), eventGroups },
      ]}
      />
    </>
  );
}

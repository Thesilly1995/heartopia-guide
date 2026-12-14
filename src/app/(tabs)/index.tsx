import { Link } from 'expo-router';
import Head from 'expo-router/head';
import { useMemo, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MembershipCard } from '@/components/heartopia/membership-card';
import { PremiumCrownIcon } from '@/components/heartopia/premium-crown-icon';
import { ProfileCard } from '@/components/heartopia/profile-card';
import { ZoomableImage } from '@/components/heartopia/zoomable-image';
import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { PLOT_CALENDAR_IMAGE_URL } from '@/constants/remote';
import { useBubblesProgress } from '@/data/bubbles-progress';
import { useDailyPlots } from '@/data/daily-plots';
import { useCurrentEventMeta } from '@/data/event-meta';
import { HobbyLevelKey, useHobbyLevels } from '@/data/hobby-levels';
import { useMeteorSpots } from '@/data/meteor-spots';
import { useMissionsProgress } from '@/data/missions-progress';
import { useRainbowSpots } from '@/data/rainbow-spots';
import { useWeekForecast } from '@/data/week-forecast';
import { LANGUAGES, useLanguage } from '@/hooks/use-language';
import { usePremium } from '@/hooks/use-premium';
import { SERVERS, useServer } from '@/hooks/use-server';
import { useThemePreference } from '@/hooks/use-theme-preference';
import { formatGmtOffset } from '@/lib/reset-schedule';

type LocalizedText = { nl: string; en: string; es: string; pt: string; fr: string; de: string };

const SECTIONS: {
  label: LocalizedText;
  items: { href: string | null; icon: string; title: LocalizedText; desc: LocalizedText; langs?: ('nl' | 'en' | 'es' | 'pt' | 'fr' | 'de')[]; levelKey?: HobbyLevelKey }[];
}[] = [
  {
    label: { nl: "Hobby's", en: 'Hobbies', es: 'Aficiones', pt: 'Hobbies', fr: 'Loisirs', de: 'Hobbys' },
    items: [
      { href: '/vissen', icon: '🎣', title: { nl: 'Vissen', en: 'Fishing', es: 'Pesca', pt: 'Pesca', fr: 'Pêche', de: 'Angeln' }, desc: { nl: 'Vissoorten, plekken & tijden', en: 'Fish species, spots & times', es: 'Especies de peces, lugares y horarios', pt: 'Espécies de peixes, locais e horários', fr: 'Espèces de poissons, lieux et horaires', de: 'Fischarten, Orte & Zeiten' }, levelKey: 'vissen' },
      { href: '/koken', icon: '🍳', title: { nl: 'Koken', en: 'Cooking', es: 'Cocinar', pt: 'Cozinhar', fr: 'Cuisine', de: 'Kochen' }, desc: { nl: 'Recepten & ingrediënten', en: 'Recipes & ingredients', es: 'Recetas e ingredientes', pt: 'Receitas e ingredientes', fr: 'Recettes et ingrédients', de: 'Rezepte & Zutaten' }, levelKey: 'koken' },
      { href: '/tuinieren', icon: '🌱', title: { nl: 'Tuinieren', en: 'Gardening', es: 'Jardinería', pt: 'Jardinagem', fr: 'Jardinage', de: 'Gärtnern' }, desc: { nl: 'Zaden, groei & oogst', en: 'Seeds, growth & harvest', es: 'Semillas, crecimiento y cosecha', pt: 'Sementes, crescimento e colheita', fr: 'Graines, croissance et récolte', de: 'Samen, Wachstum & Ernte' }, levelKey: 'tuinieren' },
      { href: '/insecten', icon: '🦋', title: { nl: 'Insecten', en: 'Insects', es: 'Insectos', pt: 'Insetos', fr: 'Insectes', de: 'Insekten' }, desc: { nl: 'Vlinders, kevers & meer', en: 'Butterflies, beetles & more', es: 'Mariposas, escarabajos y más', pt: 'Borboletas, besouros e mais', fr: 'Papillons, coléoptères et plus', de: 'Schmetterlinge, Käfer & mehr' }, levelKey: 'insecten' },
      { href: '/vogels', icon: '🐦', title: { nl: 'Vogels', en: 'Birds', es: 'Aves', pt: 'Aves', fr: 'Oiseaux', de: 'Vögel' }, desc: { nl: 'Vogelsoorten & plekken', en: 'Bird species & spots', es: 'Especies de aves y lugares', pt: 'Espécies de aves e locais', fr: 'Espèces d\'oiseaux et lieux', de: 'Vogelarten & Orte' }, levelKey: 'vogels' },
      { href: '/ocean-cleanup', icon: '🌊', title: { nl: 'Ocean Cleanup', en: 'Ocean Cleanup', es: 'Limpieza del océano', pt: 'Limpeza do oceano', fr: 'Ocean Cleanup', de: 'Ocean Cleanup' }, desc: { nl: 'Vervuiling opruimen & schelpen', en: 'Cleaning up pollution & shells', es: 'Limpiar la contaminación y conchas', pt: 'Limpar a poluição e conchas', fr: 'Nettoyer la pollution et les coquillages', de: 'Verschmutzung aufräumen & Muscheln' }, levelKey: 'ocean_cleanup' },
      { href: '/beeldhouwen', icon: '🏖️', title: { nl: 'Beeldhouwen', en: 'Sculpting', es: 'Escultura', pt: 'Escultura', fr: 'Sculpture', de: 'Bildhauen' }, desc: { nl: 'Zand-, sneeuw- en pompoensculpturen', en: 'Sand, snow and pumpkin sculptures', es: 'Esculturas de arena, nieve y calabaza', pt: 'Esculturas de areia, neve e abóbora', fr: 'Sculptures de sable, de neige et de citrouille', de: 'Sand-, Schnee- und Kürbisskulpturen' } },
      { href: '/huisdieren', icon: '🐾', title: { nl: 'Dog & Cat Moments', en: 'Dog & Cat Moments', es: 'Dog & Cat Moments', pt: 'Dog & Cat Moments', fr: 'Dog & Cat Moments', de: 'Dog & Cat Moments' }, desc: { nl: 'Huisdieren adopteren & verzorgen', en: 'Adopt & care for pets', es: 'Adopta y cuida mascotas', pt: 'Adote e cuide de animais de estimação', fr: 'Adopter et prendre soin des animaux', de: 'Haustiere adoptieren & pflegen' } },
    ],
  },
  {
    label: { nl: 'Extra', en: 'Extra', es: 'Extra', pt: 'Extra', fr: 'Extra', de: 'Extra' },
    items: [
      { href: '/wilde-dieren', icon: '🦊', title: { nl: 'Wilde Dieren', en: 'Wild Animals', es: 'Animales Salvajes', pt: 'Animais Selvagens', fr: 'Animaux Sauvages', de: 'Wildtiere' }, desc: { nl: 'Voertroggen, eten & vriendschap', en: 'Feeding troughs, food & friendship', es: 'Comederos, comida y amistad', pt: 'Comedouros, comida e amizade', fr: 'Mangeoires, nourriture et amitié', de: 'Futtertröge, Essen & Freundschaft' } },
      { href: '/wilde-ingredienten', icon: '🌿', title: { nl: 'Wilde Ingrediënten', en: 'Wild Ingredients', es: 'Ingredientes Silvestres', pt: 'Ingredientes Selvagens', fr: 'Ingrédients Sauvages', de: 'Wilde Zutaten' }, desc: { nl: 'Fruit, paddenstoelen & materialen', en: 'Fruit, mushrooms & materials', es: 'Fruta, setas y materiales', pt: 'Frutas, cogumelos e materiais', fr: 'Fruits, champignons et matériaux', de: 'Obst, Pilze & Materialien' } },
    ],
  },
  {
    label: { nl: 'Spel', en: 'Game', es: 'Juego', pt: 'Jogo', fr: 'Jeu', de: 'Spiel' },
    items: [
      { href: '/badges', icon: '🏅', title: { nl: 'Badges', en: 'Badges', es: 'Insignias', pt: 'Emblemas', fr: 'Badges', de: 'Abzeichen' }, desc: { nl: 'Prestaties', en: 'Achievements', es: 'Logros', pt: 'Conquistas', fr: 'Succès', de: 'Erfolge' } },
      { href: '/puzzels-boeken', icon: '🧩', title: { nl: "Puzzels, Boeken & CD's", en: 'Puzzles, Books & Records', es: 'Puzzles, Libros y Discos', pt: 'Quebra-cabeças, Livros e Discos', fr: 'Puzzles, Livres et Disques', de: 'Rätsel, Bücher & Schallplatten' }, desc: { nl: "Other Collections: puzzels, boeken & cd's", en: 'Other Collections: puzzles, books & records', es: 'Other Collections: puzzles, libros y discos', pt: 'Other Collections: quebra-cabeças, livros e discos', fr: 'Other Collections : puzzles, livres et disques', de: 'Other Collections: Rätsel, Bücher & Schallplatten' } },
      { href: '/codes', icon: '🎁', title: { nl: 'Codes', en: 'Codes', es: 'Códigos', pt: 'Códigos', fr: 'Codes', de: 'Codes' }, desc: { nl: 'Actieve & verlopen codes', en: 'Active & expired codes', es: 'Códigos activos y caducados', pt: 'Códigos ativos e expirados', fr: 'Codes actifs et expirés', de: 'Aktive & abgelaufene Codes' } },
      { href: '/dreams', icon: '🎈', title: { nl: 'Dreams', en: 'Dreams', es: 'Dreams', pt: 'Dreams', fr: 'Dreams', de: 'Dreams' }, desc: { nl: 'Dream goals & voortgang per Dream', en: 'Dream goals & progress per Dream', es: 'Dream goals y progreso por Dream', pt: 'Dream goals e progresso por Dream', fr: 'Dream goals et progression par Dream', de: 'Dream Goals & Fortschritt pro Dream' } },
    ],
  },
  {
    label: { nl: 'Premium', en: 'Premium', es: 'Premium', pt: 'Premium', fr: 'Premium', de: 'Premium' },
    items: [
      { href: '/dashboard', icon: '📊', title: { nl: 'Voortgangsdashboard', en: 'Progress Dashboard', es: 'Panel de Progreso', pt: 'Painel de Progresso', fr: 'Tableau de Progression', de: 'Fortschritts-Dashboard' }, desc: { nl: 'Overzicht van je voortgang in alle catalogussen', en: 'Overview of your progress across all catalogs', es: 'Resumen de tu progreso en todos los catálogos', pt: 'Resumo do seu progresso em todos os catálogos', fr: 'Aperçu de votre progression dans tous les catalogues', de: 'Überblick über deinen Fortschritt in allen Katalogen' } },
      { href: '/volgend-event', icon: '📅', title: { nl: 'Volgend Event', en: 'Next Event', es: 'Próximo Evento', pt: 'Próximo Evento', fr: 'Prochain Événement', de: 'Nächstes Event' }, desc: { nl: 'Alvast ingrediënten verzamelen voor het volgende event', en: 'Get a head start collecting ingredients for the next event', es: 'Adelántate recolectando ingredientes para el próximo evento', pt: 'Adiante-se coletando ingredientes para o próximo evento', fr: "Prends de l'avance en collectant les ingrédients pour le prochain événement", de: 'Schon mal Zutaten sammeln für das nächste Event' } },
      { href: '/meldingen', icon: '🔔', title: { nl: 'Meldingen', en: 'Notifications', es: 'Notificaciones', pt: 'Notificações', fr: 'Notifications', de: 'Benachrichtigungen' }, desc: { nl: 'Herinneringen bij nieuwe events & bijzonder weer', en: 'Reminders for new events & special weather', es: 'Recordatorios de nuevos eventos y clima especial', pt: 'Lembretes de novos eventos e clima especial', fr: 'Rappels pour les nouveaux événements et la météo spéciale', de: 'Erinnerungen bei neuen Events & besonderem Wetter' } },
      { href: '/cloud-save', icon: '☁️', title: { nl: 'Cloud Save', en: 'Cloud Save', es: 'Guardado en la Nube', pt: 'Salvamento na Nuvem', fr: 'Sauvegarde Cloud', de: 'Cloud-Speicherung' }, desc: { nl: 'Voortgang bewaren & gebruiken op een ander toestel', en: 'Save your progress & use it on another device', es: 'Guarda tu progreso y úsalo en otro dispositivo', pt: 'Salve seu progresso e use em outro dispositivo', fr: 'Sauvegardez votre progression et utilisez-la sur un autre appareil', de: 'Fortschritt speichern & auf einem anderen Gerät nutzen' } },
      { href: '/tips', icon: '💡', title: { nl: 'Tips & Tricks', en: 'Tips & Tricks', es: 'Trucos y Consejos', pt: 'Dicas e Truques', fr: 'Astuces et Conseils', de: 'Tipps & Tricks' }, desc: { nl: 'Handige weetjes over het spel en events', en: 'Handy things to know about the game and events', es: 'Datos útiles sobre el juego y los eventos', pt: 'Informações úteis sobre o jogo e eventos', fr: 'Infos utiles à savoir sur le jeu et les événements', de: 'Nützliches Wissen über das Spiel und Events' } },
      { href: '/ordering-machine', icon: '🎫', title: { nl: 'Ordering Machine', en: 'Ordering Machine', es: 'Ordering Machine', pt: 'Ordering Machine', fr: 'Ordering Machine', de: 'Ordering Machine' }, desc: { nl: 'Prijzen & items per event-catalogus', en: 'Prices & items per event catalog', es: 'Precios y artículos por catálogo de evento', pt: 'Preços e itens por catálogo de evento', fr: "Prix et objets par catalogue d'événement", de: 'Preise & Artikel pro Event-Katalog' } },
    ],
  },
  {
    label: { nl: 'Overig', en: 'Other', es: 'Otros', pt: 'Outros', fr: 'Autre', de: 'Sonstiges' },
    items: [
      { href: '/todo', icon: '📝', title: { nl: 'To-do', en: 'To-do', es: 'Tareas', pt: 'Tarefas', fr: 'À faire', de: 'To-do' }, desc: { nl: 'Wat wil je nog gaan doen?', en: 'What do you still want to do?', es: '¿Qué más quieres hacer?', pt: 'O que você ainda quer fazer?', fr: 'Que voulez-vous encore faire ?', de: 'Was möchtest du noch tun?' } },
      { href: '/feedback', icon: '💡', title: { nl: 'Feedback', en: 'Feedback', es: 'Comentarios', pt: 'Feedback', fr: 'Retour', de: 'Feedback' }, desc: { nl: 'Deel je ideeën voor de gids', en: 'Share your ideas for the guide', es: 'Comparte tus ideas para la guía', pt: 'Compartilhe suas ideias para o guia', fr: 'Partagez vos idées pour le guide', de: 'Teile deine Ideen für den Guide' } },
      { href: '/discord', icon: '💬', title: { nl: 'Discord', en: 'Discord', es: 'Discord', pt: 'Discord', fr: 'Discord', de: 'Discord' }, desc: { nl: 'Kom gezellig kletsen met de community', en: 'Come hang out with the community', es: 'Discord', pt: 'Discord', fr: 'Discord', de: 'Discord' }, langs: ['nl', 'en'] },
    ],
  },
];

const STRINGS = {
  nl: {
    welcome: 'Welkom bij',
    title: 'Heartopedia',
    unknown: 'Onbekend — vraag het na',
    active: 'Actief nu',
    inactive: 'Niet actief',
    forecastTitle: 'Weer deze week',
    comingSoon: 'Komt binnenkort ✨',
    premiumRequired: 'Vereist Premium',
    premiumTestOn: 'Test: Premium AAN',
    premiumTestOff: 'Test: Premium UIT',
    premiumBenefits: 'Neem Premium ✨',
    dailyResetNote: 'Daily reset 06:00',
    serverModalTitle: 'Kies je server',
    langModalTitle: 'Kies je taal',
    calendarLabel: 'Kalender',
    footerDisclaimer: 'Heartopedia is een onofficiële, fanmade gids voor het mobiele spel Heartopia. Niet gemaakt door, goedgekeurd door, of verbonden met de officiële ontwikkelaars of uitgever.',
  },
  en: {
    welcome: 'Welcome to',
    title: 'Heartopedia',
    unknown: 'Unknown — ask to look it up',
    active: 'Active now',
    inactive: 'Not active',
    forecastTitle: 'Weather this week',
    comingSoon: 'Coming soon ✨',
    premiumRequired: 'Requires Premium',
    premiumTestOn: 'Test: Premium ON',
    premiumTestOff: 'Test: Premium OFF',
    premiumBenefits: 'Get Premium ✨',
    dailyResetNote: 'Daily reset 06:00',
    serverModalTitle: 'Choose your server',
    langModalTitle: 'Choose your language',
    calendarLabel: 'Calendar',
    footerDisclaimer: 'Heartopedia is an unofficial, fan-made guide for the mobile game Heartopia. Not made by, endorsed by, or affiliated with the official developers or publisher.',
  },
  es: {
    welcome: 'Bienvenido a',
    title: 'Heartopedia',
    unknown: 'Desconocido — lo confirmaremos',
    active: 'Activo ahora',
    inactive: 'No activo',
    forecastTitle: 'Clima esta semana',
    comingSoon: 'Próximamente ✨',
    premiumRequired: 'Requiere Premium',
    premiumTestOn: 'Prueba: Premium ACTIVADO',
    premiumTestOff: 'Prueba: Premium DESACTIVADO',
    premiumBenefits: 'Obtén Premium ✨',
    dailyResetNote: 'Reinicio diario 06:00',
    serverModalTitle: 'Elige tu servidor',
    langModalTitle: 'Elige tu idioma',
    calendarLabel: 'Calendario',
    footerDisclaimer: 'Heartopedia es una guía no oficial hecha por fans para el juego móvil Heartopia. No está hecha por, respaldada por, ni afiliada con los desarrolladores oficiales o el editor.',
  },
  pt: {
    welcome: 'Bem-vindo(a) ao',
    title: 'Heartopedia',
    unknown: 'Desconhecido — vamos confirmar',
    active: 'Ativo agora',
    inactive: 'Não ativo',
    forecastTitle: 'Clima esta semana',
    comingSoon: 'Em breve ✨',
    premiumRequired: 'Requer Premium',
    premiumTestOn: 'Teste: Premium ATIVADO',
    premiumTestOff: 'Teste: Premium DESATIVADO',
    premiumBenefits: 'Obtenha Premium ✨',
    dailyResetNote: 'Reinício diário 06:00',
    serverModalTitle: 'Escolha seu servidor',
    langModalTitle: 'Escolha seu idioma',
    calendarLabel: 'Calendário',
    footerDisclaimer: 'Heartopedia é um guia não oficial feito por fãs para o jogo mobile Heartopia. Não é feito por, endossado por, ou afiliado aos desenvolvedores oficiais ou à editora.',
  },
  fr: {
    welcome: 'Bienvenue sur',
    title: 'Heartopedia',
    unknown: 'Inconnu — nous allons vérifier',
    active: 'Actif maintenant',
    inactive: 'Non actif',
    forecastTitle: 'Météo cette semaine',
    comingSoon: 'Bientôt disponible ✨',
    premiumRequired: 'Nécessite Premium',
    premiumTestOn: 'Test : Premium ACTIVÉ',
    premiumTestOff: 'Test : Premium DÉSACTIVÉ',
    premiumBenefits: 'Obtenir Premium ✨',
    dailyResetNote: 'Réinitialisation quotidienne 06:00',
    serverModalTitle: 'Choisissez votre serveur',
    langModalTitle: 'Choisissez votre langue',
    calendarLabel: 'Calendrier',
    footerDisclaimer: "Heartopedia est un guide non officiel réalisé par des fans pour le jeu mobile Heartopia. Non créé par, approuvé par, ni affilié aux développeurs officiels ou à l'éditeur.",
  },
  de: {
    welcome: 'Willkommen bei',
    title: 'Heartopedia',
    unknown: 'Unbekannt — wir fragen nach',
    active: 'Gerade aktiv',
    inactive: 'Nicht aktiv',
    forecastTitle: 'Wetter diese Woche',
    comingSoon: 'Demnächst ✨',
    premiumRequired: 'Erfordert Premium',
    premiumTestOn: 'Test: Premium AN',
    premiumTestOff: 'Test: Premium AUS',
    premiumBenefits: 'Premium holen ✨',
    dailyResetNote: 'Tägliches Reset 06:00',
    serverModalTitle: 'Wähle deinen Server',
    langModalTitle: 'Wähle deine Sprache',
    calendarLabel: 'Kalender',
    footerDisclaimer: 'Heartopedia ist ein inoffizieller, von Fans erstellter Guide für das Mobile-Game Heartopia. Nicht erstellt von, unterstützt von oder verbunden mit den offiziellen Entwicklern oder dem Publisher.',
  },
} as const;

export default function HomeScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language, setLanguage } = useLanguage();
  const { premium, togglePremium } = usePremium();
  const { server, setServer } = useServer();
  const { scheme, setDarkMode } = useThemePreference();
  const s = STRINGS[language];
  const [forecastExpanded, setForecastExpanded] = useState(false);
  const [comingSoonKey, setComingSoonKey] = useState<string | null>(null);
  const [serverPickerOpen, setServerPickerOpen] = useState(false);
  const [langPickerOpen, setLangPickerOpen] = useState(false);
  const { levels: hobbyLevels, setLevel: saveHobbyLevel } = useHobbyLevels();
  const dailyPlots = useDailyPlots();
  const eventMeta = useCurrentEventMeta();
  const rainbowSpots = useRainbowSpots();
  const meteorSpots = useMeteorSpots();
  const weekForecast = useWeekForecast();
  const missionsProgress = useMissionsProgress();
  const bubblesProgress = useBubblesProgress();
  return (
    <SafeAreaView style={styles.safeArea}>
      <Head>
        <title>Heartopedia — gratis gids voor Heartopia</title>
        <meta
          name="description"
          content="Heartopedia is een gratis, onofficiële gids voor de game Heartopia: vissen, vogels, insecten, recepten, events, giftcodes en meer — altijd actueel."
        />
        <link rel="canonical" href="https://heartopia-guide-nine.vercel.app/" />
        <meta property="og:title" content="Heartopedia — gratis gids voor Heartopia" />
        <meta
          property="og:description"
          content="Een gratis, onofficiële gids voor de game Heartopia: vissen, vogels, insecten, recepten, events, giftcodes en meer — altijd actueel."
        />
        <meta property="og:url" content="https://heartopia-guide-nine.vercel.app/" />
      </Head>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <View>
              <Text style={styles.welcome}>{s.welcome}</Text>
              <Text style={styles.title}>{s.title}</Text>
            </View>
            <View style={styles.headerTopRight}>
              <Pressable style={styles.serverSwitch} onPress={() => setServerPickerOpen(true)} hitSlop={8}>
                <Text style={styles.serverSwitchText}>🌐 {server.label}</Text>
              </Pressable>
              <Pressable style={styles.langSwitch} onPress={() => setLangPickerOpen(true)} hitSlop={8}>
                <Text style={styles.langSwitchText}>🌍 {language.toUpperCase()}</Text>
              </Pressable>
              {Platform.OS === 'web' && (
                <View style={styles.darkModeSwitch}>
                  <Text style={styles.darkModeSwitchText}>{scheme === 'dark' ? '🌙' : '☀️'}</Text>
                  <Switch
                    value={scheme === 'dark'}
                    onValueChange={setDarkMode}
                    trackColor={{ false: colors.line, true: colors.forest }}
                    thumbColor={colors.card}
                  />
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.profileCardWrapper}>
          <ProfileCard />
          <View style={styles.profileDivider} />
          <MembershipCard />
        </View>

        <Link href="/events" asChild>
          <TouchableOpacity style={styles.statusCard}>
            <Text style={styles.statusIcon}>{eventMeta.emoji}</Text>
            <View style={styles.statusText}>
              <Text style={styles.statusTitle}>{eventMeta.name}</Text>
              <Text style={styles.statusDesc}>{eventMeta.dates}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </Link>

        {weekForecast.length > 0 && (
          <View style={styles.forecastCard}>
            <Pressable
              style={styles.forecastHeader}
              onPress={() => setForecastExpanded((v) => !v)}
              hitSlop={4}
            >
              <Text style={styles.forecastTitle}>{s.forecastTitle}</Text>
              <View style={styles.forecastHeaderRight}>
                {!forecastExpanded && (
                  <View style={styles.forecastPreview}>
                    <Text style={styles.forecastDay}>{weekForecast[0].weekdayLabel}</Text>
                    <View style={styles.forecastIconRow}>
                      {weekForecast[0].slots.map((slot, i) => (
                        <Text key={i} style={styles.forecastIcon}>{slot.emoji}</Text>
                      ))}
                    </View>
                  </View>
                )}
                <Text style={[styles.chevron, forecastExpanded && styles.chevronExpanded]}>›</Text>
              </View>
            </Pressable>
            {forecastExpanded &&
              weekForecast.map((entry) => (
                <View key={entry.date} style={styles.forecastRow}>
                  <Text style={[styles.forecastDay, styles.forecastDayFixed]}>{entry.dayLabel}</Text>
                  <View style={styles.forecastIconRow}>
                    {entry.slots.map((slot, i) => (
                      <View key={i} style={styles.forecastSlot}>
                        <Text style={styles.forecastIcon}>{slot.emoji}</Text>
                        {slot.blockLabel && <Text style={styles.forecastBlockLabel}>{slot.blockLabel}</Text>}
                      </View>
                    ))}
                  </View>
                </View>
              ))}
          </View>
        )}

        <Link href="/rainbow-meteor" asChild>
          <TouchableOpacity style={styles.plotsCard}>
            <View style={styles.plotsRow}>
              <Text style={styles.plotsRowIcon}>🌈</Text>
              <Text style={styles.plotsRowText}>{rainbowSpots.length > 0 ? s.active : s.inactive}</Text>
            </View>
            <View style={styles.plotsRow}>
              <Text style={styles.plotsRowIcon}>☄️</Text>
              <Text style={styles.plotsRowText}>{meteorSpots.length > 0 ? s.active : s.inactive}</Text>
            </View>
          </TouchableOpacity>
        </Link>

        <View style={styles.plotsCard}>
          <View style={styles.plotsRow}>
            <Text style={styles.plotsRowIcon}>🌳</Text>
            <Text style={styles.plotsRowText}>{dailyPlots.oakPlot ?? s.unknown}</Text>
          </View>
          <ZoomableImage
            source={{ uri: PLOT_CALENDAR_IMAGE_URL }}
            aspectRatio={1792 / 2400}
            cachePolicy="none"
            trigger={
              <View style={styles.calendarButton}>
                <Text style={styles.calendarButtonText}>{s.calendarLabel}</Text>
              </View>
            }
          />
          <View style={styles.plotsRow}>
            <Text style={styles.plotsRowIcon}>💎</Text>
            <Text style={styles.plotsRowText}>{dailyPlots.fluoritePlot ?? s.unknown}</Text>
          </View>
        </View>

        <View style={styles.plotsCard}>
          <Link href="/missies" asChild>
            <TouchableOpacity style={styles.plotsRow}>
              <Text style={styles.plotsRowIcon}>📋</Text>
              <Text style={styles.plotsRowText}>{missionsProgress.done}/{missionsProgress.total}</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/bubbels" asChild>
            <TouchableOpacity style={styles.plotsRow}>
              <Text style={styles.plotsRowIcon}>🫧</Text>
              <Text style={styles.plotsRowText}>{bubblesProgress.done}/{bubblesProgress.total}</Text>
            </TouchableOpacity>
          </Link>
        </View>
        <Text style={styles.dailyResetNote}>{s.dailyResetNote}</Text>

        {SECTIONS.map((section) => {
          const isPremiumSection = section.label.nl === 'Premium';
          return (
            <View key={section.label.nl} style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionLabelRow}>
                  <Text style={[styles.sectionLabel, isPremiumSection && styles.sectionLabelPremium]}>{section.label[language]}</Text>
                  {isPremiumSection && !premium && (
                    <Link href="/dashboard" asChild>
                      <Pressable style={styles.getPremiumButton} hitSlop={6}>
                        <PremiumCrownIcon size={13} />
                        <Text style={styles.getPremiumButtonText}>{s.premiumBenefits}</Text>
                      </Pressable>
                    </Link>
                  )}
                </View>
                {isPremiumSection && __DEV__ && (
                  <Pressable style={styles.premiumTestPill} onPress={togglePremium} hitSlop={6}>
                    <Text style={styles.premiumTestPillText}>{premium ? s.premiumTestOn : s.premiumTestOff}</Text>
                  </Pressable>
                )}
              </View>
              {section.items.filter((item) => !item.langs || item.langs.includes(language)).map((item) => {
                const itemKey = `${section.label.nl}:${item.title.nl}`;
                if (item.href) {
                  const card = (
                    <Link href={item.href as never} asChild>
                      <TouchableOpacity style={StyleSheet.flatten([styles.card, item.levelKey && styles.cardShortened])}>
                        <Text style={styles.cardIcon}>{item.icon}</Text>
                        <View style={styles.cardText}>
                          <Text style={styles.cardTitle}>{item.title[language]}</Text>
                          <Text style={styles.cardDesc}>{item.desc[language]}</Text>
                        </View>
                      </TouchableOpacity>
                    </Link>
                  );
                  if (!item.levelKey) {
                    return <View key={itemKey}>{card}</View>;
                  }
                  return (
                    <View key={itemKey} style={styles.cardRow}>
                      {card}
                      <View style={styles.hobbyLevelBox}>
                        <Text style={styles.hobbyLevelLabel}>Lv.</Text>
                        <TextInput
                          value={hobbyLevels[item.levelKey] ?? ''}
                          onChangeText={(v) => saveHobbyLevel(item.levelKey!, v)}
                          keyboardType="number-pad"
                          maxLength={3}
                          style={styles.hobbyLevelInput}
                        />
                      </View>
                    </View>
                  );
                }
                const isComingSoon = comingSoonKey === itemKey;
                const isPremiumLocked = isPremiumSection && !premium;
                const lockedMessage = isPremiumLocked ? s.premiumRequired : s.comingSoon;
                return (
                  <TouchableOpacity
                    key={itemKey}
                    style={styles.card}
                    onPress={() => {
                      setComingSoonKey(itemKey);
                      setTimeout(() => {
                        setComingSoonKey((current) => (current === itemKey ? null : current));
                      }, 2200);
                    }}
                  >
                    <Text style={styles.cardIcon}>{item.icon}</Text>
                    <View style={styles.cardText}>
                      <Text style={styles.cardTitle}>{item.title[language]}</Text>
                      {isComingSoon && isPremiumLocked ? (
                        <View style={styles.cardDescLockedRow}>
                          <PremiumCrownIcon size={11} />
                          <Text style={[styles.cardDesc, styles.cardDescComingSoon]}>{lockedMessage}</Text>
                        </View>
                      ) : (
                        <Text style={[styles.cardDesc, isComingSoon && styles.cardDescComingSoon]}>
                          {isComingSoon ? lockedMessage : item.desc[language]}
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}

        <Text style={styles.footerDisclaimer}>{s.footerDisclaimer}</Text>
      </ScrollView>

      <Modal visible={serverPickerOpen} transparent animationType="fade" onRequestClose={() => setServerPickerOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setServerPickerOpen(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{s.serverModalTitle}</Text>
            {SERVERS.map((option) => {
              const active = option.id === server.id;
              return (
                <Pressable
                  key={option.id}
                  style={[styles.serverOptionRow, active && styles.serverOptionRowActive]}
                  onPress={() => {
                    setServer(option);
                    setServerPickerOpen(false);
                  }}>
                  <Text style={[styles.serverOptionText, active && styles.serverOptionTextActive]}>{option.label}</Text>
                  <Text style={[styles.serverOptionOffset, active && styles.serverOptionTextActive]}>
                    {formatGmtOffset(option.offsetHours)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>

      <Modal visible={langPickerOpen} transparent animationType="fade" onRequestClose={() => setLangPickerOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setLangPickerOpen(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{s.langModalTitle}</Text>
            {LANGUAGES.map((option) => {
              const active = option.code === language;
              return (
                <Pressable
                  key={option.code}
                  style={[styles.serverOptionRow, active && styles.serverOptionRowActive]}
                  onPress={() => {
                    setLanguage(option.code);
                    setLangPickerOpen(false);
                  }}>
                  <Text style={[styles.serverOptionText, active && styles.serverOptionTextActive]}>{option.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    scrollContent: { padding: 20, paddingBottom: 40, gap: 4 },
    footerDisclaimer: { fontSize: 11, color: c.forestSoft, textAlign: 'center', lineHeight: 15, marginTop: 20, paddingHorizontal: 8 },
    header: { paddingVertical: 20, paddingTop: Platform.OS === 'web' ? 56 : 20 },
    headerTopRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
    headerTopRight: { alignItems: 'flex-end', gap: 6 },
    welcome: { color: c.forestSoft, fontSize: 14 },
    title: { color: c.forest, fontSize: 28, fontWeight: 'bold', marginTop: 4 },
    langSwitch: { backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
    langSwitchText: { fontSize: 11, fontWeight: '700', color: c.forestSoft },
    serverSwitch: { backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
    serverSwitchText: { fontSize: 11, fontWeight: '700', color: c.forestSoft },
    darkModeSwitch: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    darkModeSwitchText: { fontSize: 13 },
    modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center', padding: 24 },
    modalCard: { width: '100%', maxWidth: 320, backgroundColor: c.card, borderRadius: 18, padding: 16, gap: 8 },
    modalTitle: { fontSize: 15, fontWeight: '700', color: c.forest, marginBottom: 4 },
    serverOptionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 12, backgroundColor: c.surfaceSoft, borderWidth: 1, borderColor: c.line },
    serverOptionRowActive: { backgroundColor: c.coral, borderColor: c.coral },
    serverOptionText: { fontSize: 14, fontWeight: '600', color: c.forest },
    serverOptionOffset: { fontSize: 12, color: c.forestSoft },
    serverOptionTextActive: { color: '#FFFFFF' },
    profileCardWrapper: { marginTop: 4, gap: 10 },
    profileDivider: { height: StyleSheet.hairlineWidth, backgroundColor: c.line },
    statusCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.line,
      borderRadius: 16,
      padding: 12,
      marginTop: 4,
      gap: 10,
    },
    statusIcon: { fontSize: 20 },
    statusText: { flex: 1 },
    statusTitle: { color: c.forest, fontSize: 14, fontWeight: '700' },
    statusDesc: { color: c.forestSoft, fontSize: 11, marginTop: 1 },
    chevron: { fontSize: 16, color: c.forestSoft },
    chevronExpanded: { transform: [{ rotate: '90deg' }] },
    forecastCard: {
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.line,
      borderRadius: 16,
      padding: 12,
      marginTop: 4,
      gap: 8,
    },
    forecastHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    forecastHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    forecastPreview: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    forecastTitle: { color: c.forestSoft, fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
    forecastRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    forecastIconRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
    forecastSlot: { alignItems: 'center', gap: 1 },
    forecastIcon: { fontSize: 16 },
    forecastBlockLabel: { fontSize: 9, fontWeight: '700', color: c.forestSoft },
    forecastDay: { color: c.forest, fontSize: 13, fontWeight: '700' },
    forecastDayFixed: { width: 84 },
    plotsCard: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundColor: c.disclaimerBg,
      borderWidth: 1,
      borderColor: c.disclaimerBorder,
      borderRadius: 16,
      padding: 12,
      marginTop: 4,
    },
    plotsRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    plotsRowIcon: { fontSize: 18 },
    plotsRowText: { color: c.forest, fontSize: 13, fontWeight: '700' },
    calendarButton: { backgroundColor: c.coral, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
    calendarButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
    dailyResetNote: { color: c.forestSoft, fontSize: 10, marginTop: 4, marginLeft: 4 },
    section: { marginTop: 16, gap: 10 },
    sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
    sectionLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    sectionLabel: { color: c.forestSoft, fontSize: 14 },
    sectionLabelPremium: { color: c.coral, fontSize: 15, fontWeight: '800' },
    getPremiumButton: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: c.coral, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
    getPremiumButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
    premiumTestPill: { backgroundColor: c.surfaceSoft, borderWidth: 1, borderColor: c.line, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
    premiumTestPillText: { fontSize: 10, fontWeight: '700', color: c.forestSoft },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.card,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: c.line,
      gap: 12,
    },
    cardIcon: { fontSize: 24 },
    cardText: { flex: 1 },
    cardTitle: { color: c.forest, fontSize: 16, fontWeight: '600' },
    cardDesc: { color: c.forestSoft, fontSize: 12, marginTop: 2 },
    cardDescComingSoon: { color: c.coralDark, fontWeight: '700' },
    cardDescLockedRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
    cardRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    cardShortened: { flex: 1 },
    hobbyLevelBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: c.card,
      borderRadius: 16,
      paddingHorizontal: 10,
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: c.line,
    },
    hobbyLevelLabel: { color: c.forestSoft, fontSize: 12, fontWeight: '700' },
    hobbyLevelInput: { color: c.forest, fontSize: 14, fontWeight: '700', width: 32, textAlign: 'center', padding: 0 },
  });
}

import { router } from 'expo-router';
import { useMemo } from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { useLanguage } from '@/hooks/use-language';

const STRINGS = {
  nl: {
    title: '📦 We zijn verhuisd naar een nieuwe app',
    body: 'Heartopedia gaat verder in een nieuwe app in de Play Store. Zet eerst je voortgang veilig met Cloud Save (gratis, geen Premium nodig), en installeer daarna de nieuwe app.',
    cloudSaveCta: '☁️ Eerst naar Cloud Save',
    cta: 'Open de nieuwe app',
    dismiss: 'Later',
  },
  en: {
    title: '📦 We moved to a new app',
    body: "Heartopedia continues in a new app on the Play Store. First secure your progress with Cloud Save (free, no Premium needed), then install the new app.",
    cloudSaveCta: '☁️ Go to Cloud Save first',
    cta: 'Open the new app',
    dismiss: 'Later',
  },
  es: {
    title: '📦 Nos mudamos a una nueva app',
    body: 'Heartopedia continúa en una nueva app en Play Store. Primero protege tu progreso con Cloud Save (gratis, sin necesidad de Premium), y luego instala la nueva app.',
    cloudSaveCta: '☁️ Ir primero a Cloud Save',
    cta: 'Abrir la nueva app',
    dismiss: 'Más tarde',
  },
  pt: {
    title: '📦 Mudamos para um novo app',
    body: 'O Heartopedia continua em um novo app na Play Store. Primeiro proteja seu progresso com o Cloud Save (grátis, sem precisar de Premium), e depois instale o novo app.',
    cloudSaveCta: '☁️ Ir para o Cloud Save primeiro',
    cta: 'Abrir o novo app',
    dismiss: 'Mais tarde',
  },
  fr: {
    title: '📦 Nous avons déménagé vers une nouvelle app',
    body: "Heartopedia continue dans une nouvelle app sur le Play Store. Sécurise d'abord ta progression avec Cloud Save (gratuit, sans Premium), puis installe la nouvelle app.",
    cloudSaveCta: "☁️ Aller d'abord à Cloud Save",
    cta: "Ouvrir la nouvelle app",
    dismiss: 'Plus tard',
  },
  de: {
    title: '📦 Wir sind in eine neue App umgezogen',
    body: 'Heartopedia geht in einer neuen App im Play Store weiter. Sichere zuerst deinen Fortschritt mit Cloud Save (kostenlos, kein Premium nötig), und installiere danach die neue App.',
    cloudSaveCta: '☁️ Erst zu Cloud Save',
    cta: 'Neue App öffnen',
    dismiss: 'Später',
  },
} as const;

export function NewAppMigrationModal({ visible, onClose, playStoreUrl }: { visible: boolean; onClose: () => void; playStoreUrl: string }) {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];

  const openNewApp = async () => {
    try {
      await Linking.openURL(playStoreUrl);
    } catch {
      // openen mislukt — stil negeren
    }
    onClose();
  };

  const goToCloudSave = () => {
    onClose();
    router.push('/cloud-save' as never);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>{s.title}</Text>

          <View style={styles.bodyBox}>
            <Text style={styles.body}>{s.body}</Text>
          </View>

          <Pressable style={styles.secondaryButton} onPress={goToCloudSave}>
            <Text style={styles.secondaryButtonText}>{s.cloudSaveCta}</Text>
          </Pressable>
          <Pressable style={styles.ctaButton} onPress={openNewApp}>
            <Text style={styles.ctaButtonText}>{s.cta}</Text>
          </Pressable>
          <Pressable onPress={onClose} hitSlop={6}>
            <Text style={styles.dismissText}>{s.dismiss}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 24 },
    card: { width: '100%', maxWidth: 360, backgroundColor: c.card, borderRadius: 20, padding: 24, gap: 12, alignItems: 'center' },
    title: { fontSize: 19, fontWeight: '800', color: c.forest, textAlign: 'center' },
    bodyBox: { alignSelf: 'stretch', marginVertical: 4 },
    body: { fontSize: 13, color: c.forest, lineHeight: 19, textAlign: 'center' },
    secondaryButton: { alignSelf: 'stretch', backgroundColor: c.surfaceSoft, borderWidth: 1, borderColor: c.line, borderRadius: 999, paddingVertical: 12, marginTop: 2 },
    secondaryButtonText: { color: c.forest, fontSize: 14, fontWeight: '700', textAlign: 'center' },
    ctaButton: { alignSelf: 'stretch', backgroundColor: c.coral, borderRadius: 999, paddingVertical: 13 },
    ctaButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', textAlign: 'center' },
    dismissText: { fontSize: 12, fontWeight: '700', color: c.forestSoft },
  });
}

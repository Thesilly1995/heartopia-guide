import { useEffect, useMemo, useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { getPremiumPackagePrices, isPurchasesConfigured, type PremiumPackagePrices } from '@/constants/purchases';
import { useLanguage } from '@/hooks/use-language';
import { usePremium } from '@/hooks/use-premium';

import { PremiumCrownIcon } from './premium-crown-icon';

/** Apple's standaard EULA, van toepassing tenzij een eigen EULA is ingevuld in App Store Connect. */
const EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
/** Zelfde privacybeleid als gebruikt bij de App Store/Play Store-listing. */
const PRIVACY_POLICY_URL = 'https://claude.ai/artifact/9hhViq8KFbUCdfgs4FNLbR';

const STRINGS = {
  nl: {
    lockedTitle: 'Alleen voor Premium-leden',
    monthlyButton: (price: string | null) => (price ? `Maandelijks — ${price}/maand` : 'Maandelijks'),
    annualButton: (price: string | null) => (price ? `Jaarlijks — ${price}/jaar` : 'Jaarlijks'),
    annualBadge: '2 maanden gratis',
    working: 'Bezig...',
    restore: 'Aankopen herstellen',
    privacyPolicy: 'Privacybeleid',
    termsOfUse: 'Gebruiksvoorwaarden',
    purchaseError: 'Aankoop mislukt — probeer het later opnieuw.',
    notConfigured: 'Aankopen zijn nog niet beschikbaar — dit wordt binnenkort geactiveerd.',
    webNotice: 'Premium is alleen te koop in de Heartopedia-app. Deze webversie is gratis, met iets minder functies.',
    testButton: 'Test-premium aanzetten (alleen dev)',
    testNote: 'Alleen zichtbaar in development — testers zien dit niet.',
  },
  en: {
    lockedTitle: 'Premium members only',
    monthlyButton: (price: string | null) => (price ? `Monthly — ${price}/month` : 'Monthly'),
    annualButton: (price: string | null) => (price ? `Yearly — ${price}/year` : 'Yearly'),
    annualBadge: '2 months free',
    working: 'Working...',
    restore: 'Restore purchases',
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    purchaseError: 'Purchase failed — please try again later.',
    notConfigured: 'Purchases are not available yet — this will be enabled soon.',
    webNotice: 'Premium can only be purchased in the Heartopedia app. This web version is free, with slightly fewer features.',
    testButton: 'Enable test premium (dev only)',
    testNote: 'Only visible in development — testers do not see this.',
  },
  es: {
    lockedTitle: 'Solo para miembros Premium',
    monthlyButton: (price: string | null) => (price ? `Mensual — ${price}/mes` : 'Mensual'),
    annualButton: (price: string | null) => (price ? `Anual — ${price}/año` : 'Anual'),
    annualBadge: '2 meses gratis',
    working: 'Cargando...',
    restore: 'Restaurar compras',
    privacyPolicy: 'Política de privacidad',
    termsOfUse: 'Términos de uso',
    purchaseError: 'La compra falló — inténtalo de nuevo más tarde.',
    notConfigured: 'Las compras aún no están disponibles — se activarán pronto.',
    webNotice: 'Premium solo se puede comprar en la app de Heartopedia. Esta versión web es gratuita, con algunas funciones menos.',
    testButton: 'Activar premium de prueba (solo dev)',
    testNote: 'Solo visible en desarrollo — los testers no ven esto.',
  },
  pt: {
    lockedTitle: 'Somente para membros Premium',
    monthlyButton: (price: string | null) => (price ? `Mensal — ${price}/mês` : 'Mensal'),
    annualButton: (price: string | null) => (price ? `Anual — ${price}/ano` : 'Anual'),
    annualBadge: '2 meses grátis',
    working: 'Processando...',
    restore: 'Restaurar compras',
    privacyPolicy: 'Política de Privacidade',
    termsOfUse: 'Termos de Uso',
    purchaseError: 'Falha na compra — tente novamente mais tarde.',
    notConfigured: 'As compras ainda não estão disponíveis — isso será ativado em breve.',
    webNotice: 'O Premium só pode ser comprado no app do Heartopedia. Esta versão web é gratuita, com um pouco menos de funções.',
    testButton: 'Ativar premium de teste (somente dev)',
    testNote: 'Visível apenas em desenvolvimento — testers não veem isso.',
  },
  fr: {
    lockedTitle: 'Réservé aux membres Premium',
    monthlyButton: (price: string | null) => (price ? `Mensuel — ${price}/mois` : 'Mensuel'),
    annualButton: (price: string | null) => (price ? `Annuel — ${price}/an` : 'Annuel'),
    annualBadge: '2 mois gratuits',
    working: 'Chargement...',
    restore: 'Restaurer les achats',
    privacyPolicy: 'Politique de confidentialité',
    termsOfUse: "Conditions d'utilisation",
    purchaseError: "L'achat a échoué — réessaie plus tard.",
    notConfigured: "Les achats ne sont pas encore disponibles — ce sera bientôt activé.",
    webNotice: "Premium ne peut être acheté que dans l'application Heartopedia. Cette version web est gratuite, avec un peu moins de fonctionnalités.",
    testButton: 'Activer le premium de test (dev uniquement)',
    testNote: 'Visible uniquement en développement — les testeurs ne voient pas ceci.',
  },
  de: {
    lockedTitle: 'Nur für Premium-Mitglieder',
    monthlyButton: (price: string | null) => (price ? `Monatlich — ${price}/Monat` : 'Monatlich'),
    annualButton: (price: string | null) => (price ? `Jährlich — ${price}/Jahr` : 'Jährlich'),
    annualBadge: '2 Monate gratis',
    working: 'Wird bearbeitet...',
    restore: 'Käufe wiederherstellen',
    privacyPolicy: 'Datenschutzrichtlinie',
    termsOfUse: 'Nutzungsbedingungen',
    purchaseError: 'Kauf fehlgeschlagen — versuch es später noch einmal.',
    notConfigured: 'Käufe sind noch nicht verfügbar — das wird bald freigeschaltet.',
    webNotice: 'Premium kann nur in der Heartopedia-App gekauft werden. Diese Webversion ist kostenlos, mit etwas weniger Funktionen.',
    testButton: 'Test-Premium aktivieren (nur Dev)',
    testNote: 'Nur in der Entwicklung sichtbar — Tester sehen das nicht.',
  },
} as const;

export function PremiumLockedView({ text }: { text: string }) {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];
  const { setPremium, purchasing, purchaseError, purchasePremium, restorePurchases } = usePremium();
  const [prices, setPrices] = useState<PremiumPackagePrices>({ monthly: null, annual: null });
  const purchasesAvailable = isPurchasesConfigured;

  useEffect(() => {
    getPremiumPackagePrices().then(setPrices);
  }, []);

  return (
    <View style={styles.lockedContent}>
      <Text style={styles.lockedIcon}>🔒</Text>
      <Text style={styles.lockedTitle}>{s.lockedTitle}</Text>
      <Text style={styles.lockedText}>{text}</Text>

      {purchasesAvailable ? (
        <>
          <Pressable style={styles.upgradeButton} disabled={purchasing} onPress={() => purchasePremium('monthly')}>
            <View style={styles.upgradeButtonInner}>
              <Text style={styles.upgradeButtonText}>{purchasing ? s.working : s.monthlyButton(prices.monthly)}</Text>
              {!purchasing && <PremiumCrownIcon size={15} />}
            </View>
          </Pressable>
          <Pressable style={styles.annualButton} disabled={purchasing} onPress={() => purchasePremium('annual')}>
            <Text style={styles.annualBadge}>{s.annualBadge}</Text>
            <View style={styles.upgradeButtonInner}>
              <Text style={styles.upgradeButtonText}>{purchasing ? s.working : s.annualButton(prices.annual)}</Text>
              {!purchasing && <PremiumCrownIcon size={15} />}
            </View>
          </Pressable>
          <Pressable onPress={restorePurchases} disabled={purchasing} hitSlop={6}>
            <Text style={styles.restoreLink}>{s.restore}</Text>
          </Pressable>
          {purchaseError && <Text style={styles.errorText}>{s.purchaseError}</Text>}
          <View style={styles.legalLinksRow}>
            <Pressable onPress={() => Linking.openURL(PRIVACY_POLICY_URL)} hitSlop={6}>
              <Text style={styles.legalLink}>{s.privacyPolicy}</Text>
            </Pressable>
            <Text style={styles.legalLinkSeparator}>·</Text>
            <Pressable onPress={() => Linking.openURL(EULA_URL)} hitSlop={6}>
              <Text style={styles.legalLink}>{s.termsOfUse}</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <Text style={styles.notConfiguredText}>{Platform.OS === 'web' ? s.webNotice : s.notConfigured}</Text>
      )}

      {__DEV__ && Platform.OS !== 'web' && (
        <>
          <Pressable style={styles.testButton} onPress={() => setPremium(true)}>
            <Text style={styles.testButtonText}>{s.testButton}</Text>
          </Pressable>
          <Text style={styles.testNote}>{s.testNote}</Text>
        </>
      )}
    </View>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    lockedContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 10 },
    lockedIcon: { fontSize: 40 },
    lockedTitle: { fontSize: 18, fontWeight: '800', color: c.forest, textAlign: 'center' },
    lockedText: { fontSize: 13, color: c.forestSoft, textAlign: 'center', lineHeight: 19 },
    upgradeButton: { backgroundColor: c.coral, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 12, marginTop: 8, alignItems: 'center' },
    annualButton: { backgroundColor: c.coralDark, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 12, marginTop: 8, alignItems: 'center' },
    annualBadge: { color: '#FFFFFF', fontSize: 10, fontWeight: '800', opacity: 0.85, marginBottom: 2 },
    upgradeButtonInner: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    upgradeButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    restoreLink: { fontSize: 12, color: c.skyDark, textDecorationLine: 'underline', marginTop: 2 },
    legalLinksRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
    legalLink: { fontSize: 11, color: c.forestSoft, textDecorationLine: 'underline' },
    legalLinkSeparator: { fontSize: 11, color: c.forestSoft },
    errorText: { fontSize: 12, color: c.coralDark, textAlign: 'center' },
    notConfiguredText: { fontSize: 12, color: c.forestSoft, textAlign: 'center', marginTop: 4 },
    testButton: { backgroundColor: c.surfaceSoft, borderWidth: 1, borderColor: c.line, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 9, marginTop: 10 },
    testButtonText: { color: c.forest, fontSize: 12, fontWeight: '700' },
    testNote: { fontSize: 10, color: c.forestSoft, textAlign: 'center' },
  });
}

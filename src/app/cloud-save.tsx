import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PremiumLockedView } from '@/components/heartopia/premium-locked';
import { ScreenHeader } from '@/components/heartopia/screen-header';
import { COLORS, ThemeColors, useHeartopiaColors } from '@/constants/heartopia-colors';
import { pullCloudSave, pushCloudSave } from '@/data/cloud-sync';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';

const STRINGS = {
  nl: {
    title: 'Cloud Save',
    subtitle: 'Voortgang bewaren & gebruiken op een ander toestel',
    webExceptionNotice: '⚠️ Let op: Cloud Save is tijdelijk open voor iedereen (ook zonder Premium) — we gaan binnenkort over naar een nieuwe app vanwege de situatie met Google Play. Maak nu een gratis account aan en zet een back-up, zodat je je voortgang straks makkelijk terugzet in de nieuwe app.',
    lockedText: 'Cloud save bewaart je voortgang (mastery, sterren, missies, to-do, feedback) online, zodat je die op een ander toestel kan terugzetten.',
    notConfiguredTitle: 'Cloud save wordt nog opgezet',
    notConfiguredText: 'De backend (Supabase) is nog niet gekoppeld aan de app — dit scherm werkt zodra dat klaar is.',
    emailPlaceholder: 'E-mailadres',
    passwordPlaceholder: 'Wachtwoord (min. 6 tekens)',
    signIn: 'Inloggen',
    signUp: 'Account aanmaken',
    toggleToSignUp: 'Nog geen account? Account aanmaken',
    toggleToSignIn: 'Al een account? Inloggen',
    working: 'Bezig...',
    loggedInAs: 'Ingelogd als',
    signOut: 'Uitloggen',
    backupButton: 'Nu back-uppen naar cloud',
    restoreButton: 'Herstellen vanaf cloud',
    backupDone: (n: number) => `✓ ${n} items opgeslagen in de cloud`,
    restoreDone: (n: number) => `✓ ${n} items hersteld vanaf de cloud`,
    restoreEmpty: 'Nog geen back-up gevonden voor dit account.',
    restoreConfirmTitle: 'Voortgang herstellen?',
    restoreConfirmText: 'Dit overschrijft de voortgang op dit toestel met de laatste cloud-back-up. Weet je het zeker?',
    cancel: 'Annuleren',
    confirm: 'Herstellen',
    deleteAccountLink: 'Account verwijderen',
    deleteAccountConfirmTitle: 'Account definitief verwijderen?',
    deleteAccountConfirmText: 'Dit verwijdert je account en je cloud-back-up permanent. Dit kan niet ongedaan worden gemaakt.',
    deleteAccountConfirm: 'Definitief verwijderen',
    deleteAccountError: 'Verwijderen mislukt — probeer het opnieuw.',
  },
  en: {
    title: 'Cloud Save',
    subtitle: 'Save your progress & use it on another device',
    webExceptionNotice: "⚠️ Note: Cloud Save is temporarily open to everyone (no Premium needed) — we're moving to a new app soon because of the Google Play situation. Create a free account now and back up your progress, so you can easily restore it in the new app later.",
    lockedText: 'Cloud save stores your progress (mastery, stars, missions, to-do, feedback) online, so you can restore it on another device.',
    notConfiguredTitle: 'Cloud save is still being set up',
    notConfiguredText: 'The backend (Supabase) is not yet connected to the app — this screen will work once that is ready.',
    emailPlaceholder: 'Email address',
    passwordPlaceholder: 'Password (min. 6 characters)',
    signIn: 'Sign in',
    signUp: 'Create account',
    toggleToSignUp: "Don't have an account? Create one",
    toggleToSignIn: 'Already have an account? Sign in',
    working: 'Working...',
    loggedInAs: 'Signed in as',
    signOut: 'Sign out',
    backupButton: 'Back up to cloud now',
    restoreButton: 'Restore from cloud',
    backupDone: (n: number) => `✓ ${n} items saved to the cloud`,
    restoreDone: (n: number) => `✓ ${n} items restored from the cloud`,
    restoreEmpty: 'No backup found yet for this account.',
    restoreConfirmTitle: 'Restore progress?',
    restoreConfirmText: 'This overwrites the progress on this device with the latest cloud backup. Are you sure?',
    cancel: 'Cancel',
    confirm: 'Restore',
    deleteAccountLink: 'Delete account',
    deleteAccountConfirmTitle: 'Permanently delete your account?',
    deleteAccountConfirmText: 'This permanently deletes your account and your cloud backup. This cannot be undone.',
    deleteAccountConfirm: 'Delete permanently',
    deleteAccountError: 'Deletion failed — please try again.',
  },
  es: {
    title: 'Cloud Save',
    subtitle: 'Guarda tu progreso y úsalo en otro dispositivo',
    webExceptionNotice: '⚠️ Nota: Cloud Save está temporalmente abierto para todos (sin necesidad de Premium) — pronto pasaremos a una nueva app debido a la situación con Google Play. Crea una cuenta gratis ahora y haz una copia de seguridad, para poder restaurar tu progreso fácilmente en la nueva app.',
    lockedText: 'Cloud save guarda tu progreso (mastery, estrellas, misiones, tareas, feedback) en línea, para que puedas restaurarlo en otro dispositivo.',
    notConfiguredTitle: 'Cloud save todavía se está configurando',
    notConfiguredText: 'El backend (Supabase) aún no está conectado a la app — esta pantalla funcionará en cuanto esté listo.',
    emailPlaceholder: 'Correo electrónico',
    passwordPlaceholder: 'Contraseña (mín. 6 caracteres)',
    signIn: 'Iniciar sesión',
    signUp: 'Crear cuenta',
    toggleToSignUp: '¿Todavía no tienes cuenta? Crea una',
    toggleToSignIn: '¿Ya tienes cuenta? Inicia sesión',
    working: 'Procesando...',
    loggedInAs: 'Conectado como',
    signOut: 'Cerrar sesión',
    backupButton: 'Hacer copia de seguridad ahora',
    restoreButton: 'Restaurar desde la nube',
    backupDone: (n: number) => `✓ ${n} elementos guardados en la nube`,
    restoreDone: (n: number) => `✓ ${n} elementos restaurados desde la nube`,
    restoreEmpty: 'Todavía no se ha encontrado ninguna copia de seguridad para esta cuenta.',
    restoreConfirmTitle: '¿Restaurar progreso?',
    restoreConfirmText: 'Esto sobrescribirá el progreso de este dispositivo con la última copia de seguridad en la nube. ¿Estás seguro?',
    cancel: 'Cancelar',
    confirm: 'Restaurar',
    deleteAccountLink: 'Eliminar cuenta',
    deleteAccountConfirmTitle: '¿Eliminar tu cuenta definitivamente?',
    deleteAccountConfirmText: 'Esto elimina tu cuenta y tu copia de seguridad en la nube de forma permanente. No se puede deshacer.',
    deleteAccountConfirm: 'Eliminar definitivamente',
    deleteAccountError: 'Error al eliminar — inténtalo de nuevo.',
  },
  pt: {
    title: 'Cloud Save',
    subtitle: 'Salve seu progresso e use-o em outro aparelho',
    webExceptionNotice: '⚠️ Nota: o Cloud Save está temporariamente aberto para todos (sem precisar de Premium) — em breve vamos migrar para um novo app por causa da situação com a Google Play. Crie uma conta grátis agora e faça backup, para poder restaurar seu progresso facilmente no novo app.',
    lockedText: 'O cloud save guarda seu progresso (mastery, estrelas, missões, tarefas, feedback) online, para que você possa restaurá-lo em outro aparelho.',
    notConfiguredTitle: 'O cloud save ainda está sendo configurado',
    notConfiguredText: 'O backend (Supabase) ainda não está conectado ao app — esta tela vai funcionar assim que estiver pronto.',
    emailPlaceholder: 'Endereço de e-mail',
    passwordPlaceholder: 'Senha (mín. 6 caracteres)',
    signIn: 'Entrar',
    signUp: 'Criar conta',
    toggleToSignUp: 'Ainda não tem conta? Crie uma',
    toggleToSignIn: 'Já tem conta? Entrar',
    working: 'Processando...',
    loggedInAs: 'Conectado como',
    signOut: 'Sair',
    backupButton: 'Fazer backup na nuvem agora',
    restoreButton: 'Restaurar da nuvem',
    backupDone: (n: number) => `✓ ${n} itens salvos na nuvem`,
    restoreDone: (n: number) => `✓ ${n} itens restaurados da nuvem`,
    restoreEmpty: 'Ainda não foi encontrado nenhum backup para esta conta.',
    restoreConfirmTitle: 'Restaurar progresso?',
    restoreConfirmText: 'Isso vai substituir o progresso deste aparelho pelo último backup na nuvem. Tem certeza?',
    cancel: 'Cancelar',
    confirm: 'Restaurar',
    deleteAccountLink: 'Excluir conta',
    deleteAccountConfirmTitle: 'Excluir sua conta definitivamente?',
    deleteAccountConfirmText: 'Isso exclui sua conta e seu backup na nuvem permanentemente. Isso não pode ser desfeito.',
    deleteAccountConfirm: 'Excluir definitivamente',
    deleteAccountError: 'Falha ao excluir — tente novamente.',
  },
  fr: {
    title: 'Cloud Save',
    subtitle: 'Sauvegarde ta progression et utilise-la sur un autre appareil',
    webExceptionNotice: "⚠️ Remarque : Cloud Save est temporairement ouvert à tout le monde (sans besoin de Premium) — nous allons bientôt passer à une nouvelle app à cause de la situation avec Google Play. Crée un compte gratuit maintenant et fais une sauvegarde, pour pouvoir restaurer facilement ta progression dans la nouvelle app.",
    lockedText: 'Cloud save enregistre ta progression (mastery, étoiles, missions, to-do, feedback) en ligne, pour que tu puisses la restaurer sur un autre appareil.',
    notConfiguredTitle: 'Cloud save est encore en cours de mise en place',
    notConfiguredText: "Le backend (Supabase) n'est pas encore connecté à l'app — cet écran fonctionnera dès que ce sera prêt.",
    emailPlaceholder: 'Adresse e-mail',
    passwordPlaceholder: 'Mot de passe (min. 6 caractères)',
    signIn: 'Se connecter',
    signUp: 'Créer un compte',
    toggleToSignUp: "Pas encore de compte ? Crée-en un",
    toggleToSignIn: 'Déjà un compte ? Connecte-toi',
    working: 'En cours...',
    loggedInAs: 'Connecté en tant que',
    signOut: 'Se déconnecter',
    backupButton: 'Sauvegarder dans le cloud maintenant',
    restoreButton: 'Restaurer depuis le cloud',
    backupDone: (n: number) => `✓ ${n} éléments enregistrés dans le cloud`,
    restoreDone: (n: number) => `✓ ${n} éléments restaurés depuis le cloud`,
    restoreEmpty: 'Aucune sauvegarde trouvée pour ce compte pour le moment.',
    restoreConfirmTitle: 'Restaurer la progression ?',
    restoreConfirmText: "Cela remplace la progression sur cet appareil par la dernière sauvegarde cloud. Tu es sûr(e) ?",
    cancel: 'Annuler',
    confirm: 'Restaurer',
    deleteAccountLink: 'Supprimer le compte',
    deleteAccountConfirmTitle: 'Supprimer définitivement ton compte ?',
    deleteAccountConfirmText: 'Cela supprime définitivement ton compte et ta sauvegarde cloud. Cette action est irréversible.',
    deleteAccountConfirm: 'Supprimer définitivement',
    deleteAccountError: 'La suppression a échoué — réessaie.',
  },
  de: {
    title: 'Cloud Save',
    subtitle: 'Sichere deinen Fortschritt & nutze ihn auf einem anderen Gerät',
    webExceptionNotice: '⚠️ Hinweis: Cloud Save ist vorübergehend für alle geöffnet (kein Premium nötig) — wir wechseln aufgrund der Situation mit Google Play bald zu einer neuen App. Erstelle jetzt ein kostenloses Konto und sichere deinen Fortschritt, damit du ihn später in der neuen App einfach wiederherstellen kannst.',
    lockedText: 'Cloud Save speichert deinen Fortschritt (Mastery, Sterne, Missionen, To-do, Feedback) online, damit du ihn auf einem anderen Gerät wiederherstellen kannst.',
    notConfiguredTitle: 'Cloud Save wird noch eingerichtet',
    notConfiguredText: 'Das Backend (Supabase) ist noch nicht mit der App verbunden — dieser Bildschirm funktioniert, sobald das fertig ist.',
    emailPlaceholder: 'E-Mail-Adresse',
    passwordPlaceholder: 'Passwort (mind. 6 Zeichen)',
    signIn: 'Anmelden',
    signUp: 'Konto erstellen',
    toggleToSignUp: 'Noch kein Konto? Erstelle eins',
    toggleToSignIn: 'Schon ein Konto? Melde dich an',
    working: 'Einen Moment...',
    loggedInAs: 'Angemeldet als',
    signOut: 'Abmelden',
    backupButton: 'Jetzt in der Cloud sichern',
    restoreButton: 'Aus der Cloud wiederherstellen',
    backupDone: (n: number) => `✓ ${n} Elemente in der Cloud gespeichert`,
    restoreDone: (n: number) => `✓ ${n} Elemente aus der Cloud wiederhergestellt`,
    restoreEmpty: 'Für dieses Konto wurde noch kein Backup gefunden.',
    restoreConfirmTitle: 'Fortschritt wiederherstellen?',
    restoreConfirmText: 'Dadurch wird der Fortschritt auf diesem Gerät mit dem neuesten Cloud-Backup überschrieben. Bist du sicher?',
    cancel: 'Abbrechen',
    confirm: 'Wiederherstellen',
    deleteAccountLink: 'Konto löschen',
    deleteAccountConfirmTitle: 'Konto endgültig löschen?',
    deleteAccountConfirmText: 'Dadurch werden dein Konto und dein Cloud-Backup dauerhaft gelöscht. Das kann nicht rückgängig gemacht werden.',
    deleteAccountConfirm: 'Endgültig löschen',
    deleteAccountError: 'Löschen fehlgeschlagen — versuch es noch einmal.',
  },
} as const;

type Strings = (typeof STRINGS)[keyof typeof STRINGS];

export default function CloudSaveScreen() {
  const colors = useHeartopiaColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { language } = useLanguage();
  const s = STRINGS[language];
  // Tijdelijk open voor iedereen (niet alleen Premium/web): tijdens de overstap naar
  // een nieuwe app (andere package-ID, i.v.m. de Google Play-schorsing) kan iedereen
  // zo een back-up zetten en die straks in de nieuwe app terugzetten. Inloggen (eigen
  // account/wachtwoord) beveiligt dit net zo goed als de eerdere premium-check.
  const unlocked = true;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenHeader gradient={[COLORS.coral, COLORS.yellow]} icon="☁️" title={s.title} subtitle={s.subtitle} />
      {unlocked ? <UnlockedContent s={s} styles={styles} /> : <PremiumLockedView text={s.lockedText} />}
    </SafeAreaView>
  );
}

function UnlockedContent({ s, styles }: { s: Strings; styles: ReturnType<typeof makeStyles> }) {
  const { session, loading, configured } = useAuth();

  if (!configured) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.centerIcon}>🛠️</Text>
        <Text style={styles.centerTitle}>{s.notConfiguredTitle}</Text>
        <Text style={styles.centerText}>{s.notConfiguredText}</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.centerText}>{s.working}</Text>
      </View>
    );
  }

  return session ? <AccountPanel s={s} styles={styles} userId={session.user.id} email={session.user.email ?? ''} /> : <AuthForm s={s} styles={styles} />;
}

function AuthForm({ s, styles }: { s: Strings; styles: ReturnType<typeof makeStyles> }) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    const fn = mode === 'signIn' ? signIn : signUp;
    const message = await fn(email.trim(), password);
    setBusy(false);
    if (message) setError(message);
  };

  return (
    <View style={styles.formCard}>
      <Text style={styles.webExceptionNotice}>{s.webExceptionNotice}</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder={s.emailPlaceholder}
        placeholderTextColor={styles.placeholderColor.color}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder={s.passwordPlaceholder}
        placeholderTextColor={styles.placeholderColor.color}
        secureTextEntry
        style={styles.input}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
      <Pressable style={styles.primaryButton} disabled={busy || !email.trim() || password.length < 6} onPress={submit}>
        <Text style={styles.primaryButtonText}>{busy ? s.working : mode === 'signIn' ? s.signIn : s.signUp}</Text>
      </Pressable>
      <Pressable onPress={() => setMode(mode === 'signIn' ? 'signUp' : 'signIn')} hitSlop={6}>
        <Text style={styles.linkText}>{mode === 'signIn' ? s.toggleToSignUp : s.toggleToSignIn}</Text>
      </Pressable>
    </View>
  );
}

function AccountPanel({ s, styles, userId, email }: { s: Strings; styles: ReturnType<typeof makeStyles>; userId: string; email: string }) {
  const { signOut, deleteAccount } = useAuth();
  const [busy, setBusy] = useState<'backup' | 'restore' | 'delete' | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmingRestore, setConfirmingRestore] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const confirmDeleteAccount = async () => {
    setConfirmingDelete(false);
    setBusy('delete');
    setDeleteError(null);
    const error = await deleteAccount();
    setBusy(null);
    if (error) setDeleteError(s.deleteAccountError);
  };

  const backup = async () => {
    setBusy('backup');
    setMessage(null);
    const { error, keyCount } = await pushCloudSave(userId);
    setBusy(null);
    setMessage(error ?? s.backupDone(keyCount));
  };

  const confirmRestore = async () => {
    setConfirmingRestore(false);
    setBusy('restore');
    setMessage(null);
    const { error, restoredKeys } = await pullCloudSave(userId);
    setBusy(null);
    setMessage(error ?? (restoredKeys > 0 ? s.restoreDone(restoredKeys) : s.restoreEmpty));
  };

  return (
    <View style={styles.formCard}>
      <Text style={styles.centerText}>
        {s.loggedInAs} <Text style={{ fontWeight: '700' }}>{email}</Text>
      </Text>
      <Pressable style={styles.primaryButton} disabled={busy !== null} onPress={backup}>
        <Text style={styles.primaryButtonText}>{busy === 'backup' ? s.working : s.backupButton}</Text>
      </Pressable>

      {confirmingRestore ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmTitle}>{s.restoreConfirmTitle}</Text>
          <Text style={styles.confirmText}>{s.restoreConfirmText}</Text>
          <View style={styles.confirmButtonRow}>
            <Pressable style={styles.confirmCancelButton} onPress={() => setConfirmingRestore(false)}>
              <Text style={styles.confirmCancelText}>{s.cancel}</Text>
            </Pressable>
            <Pressable style={styles.confirmDestructiveButton} onPress={confirmRestore}>
              <Text style={styles.confirmDestructiveText}>{s.confirm}</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable style={styles.secondaryButton} disabled={busy !== null} onPress={() => setConfirmingRestore(true)}>
          <Text style={styles.secondaryButtonText}>{busy === 'restore' ? s.working : s.restoreButton}</Text>
        </Pressable>
      )}

      {message && <Text style={styles.centerText}>{message}</Text>}
      <Pressable onPress={signOut} hitSlop={6}>
        <Text style={styles.linkText}>{s.signOut}</Text>
      </Pressable>

      {deleteError && <Text style={styles.errorText}>{deleteError}</Text>}
      {confirmingDelete ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmTitle}>{s.deleteAccountConfirmTitle}</Text>
          <Text style={styles.confirmText}>{s.deleteAccountConfirmText}</Text>
          <View style={styles.confirmButtonRow}>
            <Pressable style={styles.confirmCancelButton} onPress={() => setConfirmingDelete(false)}>
              <Text style={styles.confirmCancelText}>{s.cancel}</Text>
            </Pressable>
            <Pressable style={styles.confirmDestructiveButton} disabled={busy !== null} onPress={confirmDeleteAccount}>
              <Text style={styles.confirmDestructiveText}>{busy === 'delete' ? s.working : s.deleteAccountConfirm}</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable onPress={() => setConfirmingDelete(true)} hitSlop={6}>
          <Text style={styles.deleteAccountLink}>{s.deleteAccountLink}</Text>
        </Pressable>
      )}
    </View>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: c.bg },
    centerContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 10 },
    centerIcon: { fontSize: 40 },
    centerTitle: { fontSize: 18, fontWeight: '800', color: c.forest, textAlign: 'center' },
    centerText: { fontSize: 13, color: c.forestSoft, textAlign: 'center', lineHeight: 19 },
    testNote: { fontSize: 11, color: c.forestSoft, textAlign: 'center', marginTop: 4 },
    formCard: { margin: 16, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 16, padding: 16, gap: 10 },
    webExceptionNotice: { fontSize: 12, color: c.coralDark, backgroundColor: c.warningBg, borderWidth: 1, borderColor: c.warningBorder, borderRadius: 10, padding: 10, lineHeight: 17 },
    input: { borderWidth: 1, borderColor: c.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: c.forest },
    placeholderColor: { color: c.forestSoft },
    primaryButton: { backgroundColor: c.coral, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
    primaryButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
    secondaryButton: { backgroundColor: c.surfaceSoft, borderWidth: 1, borderColor: c.line, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
    secondaryButtonText: { color: c.forest, fontWeight: '700', fontSize: 14 },
    linkText: { fontSize: 12, color: c.forestSoft, textDecorationLine: 'underline', textAlign: 'center' },
    deleteAccountLink: { fontSize: 12, color: c.coralDark, textDecorationLine: 'underline', textAlign: 'center' },
    errorText: { fontSize: 12, color: c.coralDark },
    confirmBox: { backgroundColor: c.surfaceSoft, borderWidth: 1, borderColor: c.line, borderRadius: 12, padding: 12, gap: 8 },
    confirmTitle: { fontSize: 13, fontWeight: '700', color: c.forest },
    confirmText: { fontSize: 12, color: c.forest, lineHeight: 17 },
    confirmButtonRow: { flexDirection: 'row', gap: 8 },
    confirmCancelButton: { flex: 1, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, borderRadius: 10, paddingVertical: 9, alignItems: 'center' },
    confirmCancelText: { color: c.forest, fontWeight: '700', fontSize: 13 },
    confirmDestructiveButton: { flex: 1, backgroundColor: c.coral, borderRadius: 10, paddingVertical: 9, alignItems: 'center' },
    confirmDestructiveText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  });
}

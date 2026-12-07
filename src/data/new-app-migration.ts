import { Platform } from 'react-native';

import { useRemoteContent } from '@/lib/remote-content';

/**
 * Of de "nieuwe app"-migratiepopup getoond moet worden, en zo ja, naar welke
 * Play Store-URL. Alleen op Android: de Google Play-schorsing (en dus de
 * nieuwe listing) raakt alleen Android — iOS en web blijven gewoon de
 * bestaande app/site, dus die gebruikers hoeven hier niks van te zien.
 */
export function useNewAppMigration(): { active: boolean; url: string | null } {
  const { payload } = useRemoteContent();
  const url = payload?.newAppPlayStoreUrl ?? null;
  const active = Platform.OS === 'android' && !!payload?.newAppMigrationActive && !!url;
  return { active, url };
}

import { useRemoteContent } from '@/lib/remote-content';

/** Of de "nieuwe app"-migratiepopup getoond moet worden, en zo ja, naar welke Play Store-URL. */
export function useNewAppMigration(): { active: boolean; url: string | null } {
  const { payload } = useRemoteContent();
  const url = payload?.newAppPlayStoreUrl ?? null;
  return { active: !!payload?.newAppMigrationActive && !!url, url };
}

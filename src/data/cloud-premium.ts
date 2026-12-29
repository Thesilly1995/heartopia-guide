import { supabase } from '@/constants/supabase';

/**
 * Premium die handmatig is toegekend aan een Cloud Save-account, los van een
 * echte RevenueCat/Store-aankoop. Gebruikt voor spelers die Premium hadden in
 * de oude app (ander package-ID na de Play Store-migratie) en daardoor hun
 * Google Play-abonnement niet via "Aankopen herstellen" kunnen terugvinden in
 * de nieuwe app — zie `premium_grants` in docs/supabase-setup.md.
 */
export async function hasCloudPremiumGrant(userId: string): Promise<boolean> {
  const { data, error } = await supabase.from('premium_grants').select('user_id').eq('user_id', userId).maybeSingle();
  if (error) return false;
  return !!data;
}

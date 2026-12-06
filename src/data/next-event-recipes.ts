import { useMemo } from 'react';

import { Language, useLanguage } from '@/hooks/use-language';
import { RemoteEventRecipe, useRemoteContent } from '@/lib/remote-content';

export interface NextEventRecipeItem {
  name: string;
  ingredients: string[];
  emoji: string;
}

function localizeRecipe(item: RemoteEventRecipe, language: Language): NextEventRecipeItem {
  const name =
    language === 'es' ? item.nameEs ?? item.nameEn
    : language === 'pt' ? item.namePt ?? item.nameEn
    : language === 'fr' ? item.nameFr ?? item.nameEn
    : language === 'de' ? item.nameDe ?? item.nameEn
    : language === 'en' ? item.nameEn
    : item.nameNl;
  const ingredients =
    language === 'es' ? item.ingredientsEs ?? item.ingredientsEn
    : language === 'pt' ? item.ingredientsPt ?? item.ingredientsEn
    : language === 'fr' ? item.ingredientsFr ?? item.ingredientsEn
    : language === 'de' ? item.ingredientsDe ?? item.ingredientsEn
    : language === 'en' ? item.ingredientsEn
    : item.ingredientsNl;
  return { name, ingredients, emoji: item.emoji };
}

/**
 * Receptenpreview van het volgende (nog niet gestarte) event — puur
 * `remote-content.json`, geen gebundelde fallback, want dit is per
 * definitie tijdelijke vooraankondiging-content.
 */
export function useNextEventRecipes(): NextEventRecipeItem[] {
  const { language } = useLanguage();
  const { payload } = useRemoteContent();

  return useMemo(() => {
    const raw = payload?.nextEventRecipes ?? [];
    return raw.map((item) => localizeRecipe(item, language));
  }, [payload, language]);
}

/** Naam van het event waar `useNextEventRecipes()` bij hoort, zoals "Eerie Eve" — blijft onvertaald. */
export function useNextEventName(): string | null {
  const { payload } = useRemoteContent();
  return payload?.nextEventName ?? null;
}

/** Sleutel van de voorbereidings-/ingrediëntenafbeelding voor "Volgend Event" (zie `PREP_IMAGES` in volgend-event.tsx), of null als er nog geen is. */
export function useNextEventPrepImage(): string | null {
  const { payload } = useRemoteContent();
  return payload?.nextEventPrepImage ?? null;
}

/** Startdatum (ISO) van het aankomende event, of null als die nog niet bekend is. */
export function useNextEventStartDate(): string | null {
  const { payload } = useRemoteContent();
  return payload?.nextEventStartDate ?? null;
}

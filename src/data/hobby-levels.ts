import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'heartopia:hobbyniveaus';

/** Max niveau per hobby, door de gebruiker bevestigd (dec 2026). Gedeeld tussen de home-tegel en het eigen tabblad van de hobby. */
export const HOBBY_LEVEL_MAX = {
  vissen: 14,
  koken: 13,
  tuinieren: 13,
  insecten: 14,
  vogels: 14,
  ocean_cleanup: 10,
} as const;

export type HobbyLevelKey = keyof typeof HOBBY_LEVEL_MAX;

export function clampHobbyLevel(key: HobbyLevelKey, value: string): string {
  const digits = value.replace(/[^0-9]/g, '');
  if (digits === '') return '';
  return String(Math.min(HOBBY_LEVEL_MAX[key], Number(digits)));
}

export function useHobbyLevels() {
  const [levels, setLevels] = useState<Record<string, string>>({});

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => setLevels(raw ? JSON.parse(raw) : {}))
      .catch(() => {});
  }, []);

  const setLevel = (key: HobbyLevelKey, value: string) => {
    const updated = { ...levels, [key]: clampHobbyLevel(key, value) };
    setLevels(updated);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated)).catch(() => {});
  };

  return { levels, setLevel };
}

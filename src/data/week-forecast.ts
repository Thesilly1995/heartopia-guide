import { useMemo } from 'react';

import { useLanguage } from '@/hooks/use-language';
import { useServer } from '@/hooks/use-server';
import { currentCalendarDateKey } from '@/lib/reset-schedule';
import { RemoteWeekForecastSlot, useRemoteContent, WeekForecastBlock, WeekForecastKind } from '@/lib/remote-content';

export interface WeekForecastSlot {
  kind: WeekForecastKind;
  emoji: string;
  label: string;
  /** bv. "00:00–06:00", null als het tijdstip nog niet bekend is. */
  blockLabel: string | null;
}

export interface WeekForecastEntry {
  date: string;
  slots: WeekForecastSlot[];
  /** Alle bijzonderheden van de dag als tekst achter elkaar, met tijd erbij zodra bekend. */
  label: string;
  /** "Vandaag" voor de dag van vandaag, anders de weekdagnaam. */
  dayLabel: string;
  /** Altijd de weekdagnaam, ook voor vandaag (bv. "Dinsdag") — voor plekken waar "Vandaag" niet duidelijk genoeg is. */
  weekdayLabel: string;
}

export const EMOJI: Record<WeekForecastKind, string> = {
  normal: '⛅',
  rain: '🌧️',
  rainbow: '🌈',
  warm_sun: '☀️',
  meteor: '☄️',
  heatwave: '😎',
  snow: '❄️',
};

export const LABELS = {
  nl: {
    normal: 'Niks bijzonders',
    rain: 'Regen',
    rainbow: 'Regenboog',
    warm_sun: 'Warme zon',
    meteor: 'Meteorenregen',
    heatwave: 'Hittegolf',
    snow: 'Sneeuw',
  },
  en: {
    normal: 'Nothing special',
    rain: 'Rain',
    rainbow: 'Rainbow',
    warm_sun: 'Warm sun',
    meteor: 'Meteor shower',
    heatwave: 'Heatwave',
    snow: 'Snow',
  },
  es: {
    normal: 'Nada especial',
    rain: 'Lluvia',
    rainbow: 'Arcoíris',
    warm_sun: 'Sol cálido',
    meteor: 'Lluvia de meteoros',
    heatwave: 'Ola de calor',
    snow: 'Nieve',
  },
  pt: {
    normal: 'Nada de especial',
    rain: 'Chuva',
    rainbow: 'Arco-íris',
    warm_sun: 'Sol quente',
    meteor: 'Chuva de meteoros',
    heatwave: 'Onda de calor',
    snow: 'Neve',
  },
  fr: {
    normal: 'Rien de spécial',
    rain: 'Pluie',
    rainbow: 'Arc-en-ciel',
    warm_sun: 'Soleil chaud',
    meteor: 'Pluie de météores',
    heatwave: 'Canicule',
    snow: 'Neige',
  },
  de: {
    normal: 'Nichts Besonderes',
    rain: 'Regen',
    rainbow: 'Regenbogen',
    warm_sun: 'Warme Sonne',
    meteor: 'Meteorenregen',
    heatwave: 'Hitzewelle',
    snow: 'Schnee',
  },
} as const;

const BLOCK_LABELS: Record<WeekForecastBlock, string> = {
  '00-06': '00:00–06:00',
  '06-12': '06:00–12:00',
  '12-18': '12:00–18:00',
  '18-00': '18:00–00:00',
};

const WEEKDAYS = {
  nl: ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  pt: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
  fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
} as const;

const TODAY_LABEL = { nl: 'Vandaag', en: 'Today', es: 'Hoy', pt: 'Hoje', fr: "Aujourd'hui", de: 'Heute' } as const;

/**
 * De weekvoorspelling (in-game weekvoorspelling-telefoontje): één rij per
 * resterende dag van vandaag tot en met zondag, inclusief dagen zonder
 * bijzonderheden — zo zie je in één oogopslag de hele week, niet alleen de
 * uitschieters. Dagen vóór vandaag worden niet getoond. Elke bijzonderheid
 * kan een tijdsblok (servertijd, een van de vier vaste 6-uursblokken)
 * hebben zodra dat bekend is, zodat spelers niet zelf het spel hoeven te
 * openen om te zien wanneer precies iets begint.
 */
export function useWeekForecast(): WeekForecastEntry[] {
  const { language } = useLanguage();
  const { server } = useServer();
  const { payload } = useRemoteContent();

  return useMemo(() => {
    const entries = payload?.weekForecast ?? [];
    const today = currentCalendarDateKey(server.offsetHours);
    return entries
      .filter((entry) => entry.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((entry) => {
        const isToday = entry.date === today;
        const weekday = WEEKDAYS[language][new Date(`${entry.date}T00:00:00`).getDay()];
        const rawKinds: (WeekForecastKind | RemoteWeekForecastSlot)[] =
          entry.kinds.length > 0 ? entry.kinds : [{ kind: 'normal' }];
        const slots: WeekForecastSlot[] = rawKinds.map((raw) => {
          const kind = typeof raw === 'string' ? raw : raw.kind;
          const block = typeof raw === 'string' ? undefined : raw.block;
          return {
            kind,
            emoji: EMOJI[kind],
            label: LABELS[language][kind],
            blockLabel: block ? BLOCK_LABELS[block] : null,
          };
        });
        return {
          date: entry.date,
          slots,
          label: slots.map((slot) => (slot.blockLabel ? `${slot.label} (${slot.blockLabel})` : slot.label)).join(' + '),
          dayLabel: isToday ? TODAY_LABEL[language] : weekday,
          weekdayLabel: weekday,
        };
      });
  }, [payload, language, server.offsetHours]);
}

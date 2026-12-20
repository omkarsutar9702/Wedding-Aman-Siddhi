import type { Language, ThemeMode } from '../types';
import { POOJA_ADDRESS_COPY_EN, VENUE_ADDRESS_COPY_EN } from '../data/content';

const STORAGE_KEYS = {
  lang: 'siddhi_aman_lang_v1',
  theme: 'siddhi_aman_theme_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadLanguage(): Language {
  const stored = safeRead<string>(STORAGE_KEYS.lang, 'en');
  return stored === 'mr' ? 'mr' : 'en';
}

export function saveLanguage(lang: Language): void {
  safeWrite(STORAGE_KEYS.lang, lang);
}

export function loadTheme(): ThemeMode {
  const stored = safeRead<string>(STORAGE_KEYS.theme, 'light');
  return stored === 'dark' ? 'dark' : 'light';
}

export function saveTheme(theme: ThemeMode): void {
  safeWrite(STORAGE_KEYS.theme, theme);
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/**
 * Generates and downloads an RFC 5545 .ics calendar file containing Haldi, Wedding Muhurat, and Pooja.
 */
export function downloadWeddingCalendarIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Siddhi and Aman Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:siddhi-aman-haldi-2027@wedding',
    'DTSTAMP:20261220T000000Z',
    // 1 Feb 2027, 18:00–21:00 IST == 12:30–15:30 UTC
    'DTSTART:20270201T123000Z',
    'DTEND:20270201T153000Z',
    'SUMMARY:Siddhi & Aman — Haldi Ceremony',
    `LOCATION:${escapeIcsText(VENUE_ADDRESS_COPY_EN)}`,
    'DESCRIPTION:Haldi Ceremony for Siddhi and Aman at Swapnapurti Resort, Karjat (West).',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:siddhi-aman-muhurat-2027@wedding',
    'DTSTAMP:20261220T000000Z',
    // 2 Feb 2027, 11:54–15:00 IST == 06:24–09:30 UTC
    'DTSTART:20270202T062400Z',
    'DTEND:20270202T093000Z',
    'SUMMARY:Siddhi & Aman — Wedding Muhurat',
    `LOCATION:${escapeIcsText(VENUE_ADDRESS_COPY_EN)}`,
    'DESCRIPTION:Wedding Muhurat (Paush Krushna 11, Shake 1948) at 11:54 AM IST at Swapnapurti Resort, Vanjar Wadi, Karjat (West).',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:siddhi-aman-pooja-2027@wedding',
    'DTSTAMP:20261220T000000Z',
    // 4 Feb 2027, 15:00–17:30 IST == 09:30–12:00 UTC
    'DTSTART:20270204T093000Z',
    'DTEND:20270204T120000Z',
    'SUMMARY:Siddhi & Aman — Pooja',
    `LOCATION:${escapeIcsText(POOJA_ADDRESS_COPY_EN)}`,
    'DESCRIPTION:Pooja on Thursday, 4 February 2027 at 3:00 PM IST.',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'siddhi-and-aman-wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

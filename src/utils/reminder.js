import { parseFullDate } from './date.js';

export const REMINDER_MINUTES = 60;

export function shiftStart(item) {
  const parsed = parseFullDate(item.fullDate);
  const match = String(item.time).match(/^(\d{1,2}):(\d{2})/);
  if (!parsed || !match) return null;
  return new Date(parsed.year, parsed.month, parsed.day, Number(match[1]), Number(match[2]));
}

export function nextShift(roster, now = new Date()) {
  const candidates = roster
    .map((item) => ({ item, start: shiftStart(item) }))
    .filter((entry) => entry.start && entry.start >= now)
    .sort((a, b) => a.start - b.start);

  if (candidates.length === 0) return null;
  const [{ item, start }] = candidates;
  return { item, start, minutesUntil: Math.round((start - now) / 60000) };
}

export function reminderBody(item) {
  const partner = item.partner && item.partner !== '-' ? ` · ${item.partner}` : '';
  return item.type === 'libur' ? `Libur${partner}` : `${item.label} ${item.time}${partner}`;
}

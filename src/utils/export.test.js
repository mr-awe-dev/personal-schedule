import { describe, expect, it } from 'vitest';
import { toCsv, toIcs } from './export.js';

const rosterItem = {
  date: '5 Des',
  fullDate: '5 Desember 2026',
  day: 'Sabtu',
  shortDay: 'Sab',
  week: 1,
  type: 'siang',
  label: 'Siang',
  time: '15:00 - 23:00',
  partner: 'Solo, Fadil',
};

describe('toCsv', () => {
  it('writes a header and escapes commas', () => {
    const lines = toCsv([rosterItem]).split('\n');
    expect(lines[0]).toBe('date,fullDate,day,shortDay,week,type,label,time,partner');
    expect(lines[1]).toContain('"Solo, Fadil"');
  });

  it('escapes quotes', () => {
    expect(toCsv([{ ...rosterItem, partner: 'A "B"' }])).toContain('"A ""B"""');
  });
});

describe('toIcs', () => {
  const now = new Date(Date.UTC(2026, 11, 5, 8, 0, 0));

  it('writes a VEVENT with local start and end', () => {
    const ics = toIcs([rosterItem], now);
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('DTSTART:20261205T150000');
    expect(ics).toContain('DTEND:20261205T230000');
    expect(ics).toContain('SUMMARY:Shift Siang');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('wraps a night shift past midnight', () => {
    const ics = toIcs([{ ...rosterItem, type: 'malam', label: 'Malam', time: '23:00 - 07:00' }], now);
    expect(ics).toContain('DTSTART:20261205T230000');
    expect(ics).toContain('DTEND:20261206T070000');
  });

  it('writes a day off as an all-day event', () => {
    const ics = toIcs([{ ...rosterItem, type: 'libur', label: 'Libur', time: '-' }], now);
    expect(ics).toContain('DTSTART;VALUE=DATE:20261205');
    expect(ics).toContain('DTEND;VALUE=DATE:20261206');
    expect(ics).toContain('SUMMARY:Libur');
  });
});

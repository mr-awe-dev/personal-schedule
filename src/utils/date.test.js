import { describe, expect, it } from 'vitest';
import {
  daysInMonth,
  isToday,
  monthKeyFromDate,
  monthKeyFromFullDate,
  monthLabel,
  monthShort,
  parseFullDate,
  toIsoDate,
  todayIso,
  todayKey,
} from './date.js';

describe('todayKey', () => {
  it('formats a date as D Mmm', () => {
    expect(todayKey(new Date(2026, 11, 5))).toBe('5 Des');
  });

  it('handles January', () => {
    expect(todayKey(new Date(2027, 0, 1))).toBe('1 Jan');
  });
});

describe('isToday', () => {
  it('matches the roster date string', () => {
    expect(isToday({ date: '5 Des' }, '5 Des', '2026-12-05')).toBe(true);
    expect(isToday({ date: '4 Des' }, '5 Des', '2026-12-05')).toBe(false);
  });

  it('does not match the same day in another year', () => {
    const item = { date: '1 Jan', fullDate: '1 Januari 2027' };
    expect(isToday(item, '1 Jan', '2027-01-01')).toBe(true);
    expect(isToday(item, '1 Jan', '2026-01-01')).toBe(false);
  });
});

describe('parseFullDate', () => {
  it('parses Indonesian long dates', () => {
    expect(parseFullDate('25 Desember 2026')).toEqual({ day: 25, month: 11, year: 2026 });
  });

  it('returns null for invalid input', () => {
    expect(parseFullDate('25-12-2026')).toBeNull();
    expect(parseFullDate('25 Foo 2026')).toBeNull();
  });
});

describe('toIsoDate', () => {
  it('converts fullDate to ISO', () => {
    expect(toIsoDate({ fullDate: '5 Desember 2026' })).toBe('2026-12-05');
  });

  it('returns null when fullDate is invalid', () => {
    expect(toIsoDate({ fullDate: 'kosong' })).toBeNull();
  });
});

describe('month helpers', () => {
  it('derives month key from fullDate', () => {
    expect(monthKeyFromFullDate({ fullDate: '1 Januari 2027' })).toBe('2027-01');
  });

  it('derives month key from a Date', () => {
    expect(monthKeyFromDate(new Date(2026, 11, 5))).toBe('2026-12');
  });

  it('formats short and long labels', () => {
    expect(monthShort('2026-12')).toBe('Des');
    expect(monthLabel('2026-12')).toBe('Desember 2026');
    expect(monthLabel('2027-01')).toBe('Januari 2027');
  });

  it('counts days in a month', () => {
    expect(daysInMonth('2026-12')).toBe(31);
    expect(daysInMonth('2027-02')).toBe(28);
  });
});

describe('todayIso', () => {
  it('formats a date as YYYY-MM-DD', () => {
    expect(todayIso(new Date(2026, 11, 5))).toBe('2026-12-05');
  });
});

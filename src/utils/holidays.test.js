import { describe, expect, it } from 'vitest';
import { findLongWeekends, getHolidays, holidayName, holidayStats, holidayTypeLabel, longWeekendFor } from './holidays.js';

describe('getHolidays', () => {
  it('finds a national holiday by roster fullDate', () => {
    const holidays = getHolidays({ fullDate: '25 Desember 2026' });
    expect(holidays).toHaveLength(1);
    expect(holidays[0]).toMatchObject({ date: '2026-12-25', name: 'Christmas Day' });
  });

  it('finds a joint holiday', () => {
    const holidays = getHolidays({ fullDate: '24 Desember 2026' });
    expect(holidays).toHaveLength(1);
    expect(holidays[0].isJointHoliday).toBe(true);
  });

  it('returns an empty list for a regular date', () => {
    expect(getHolidays({ fullDate: '5 Desember 2026' })).toEqual([]);
  });

  it('returns an empty list for an invalid fullDate', () => {
    expect(getHolidays({ fullDate: 'kosong' })).toEqual([]);
  });
});

describe('findLongWeekends', () => {
  it('detects a holiday that bridges into the weekend', () => {
    const result = findLongWeekends(
      [
        { date: '2026-12-24', name: 'Cuti Natal' },
        { date: '2026-12-25', name: 'Natal' },
      ],
      2026,
    );
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ start: '2026-12-24', end: '2026-12-27', days: 4 });
  });

  it('ignores a midweek holiday with no weekend bridge', () => {
    expect(findLongWeekends([{ date: '2026-12-09', name: 'Hari Antikorupsi' }], 2026)).toEqual([]);
  });
});

describe('holidayStats', () => {
  it('summarizes a year and includes the Christmas long weekend', () => {
    const stats = holidayStats(2026);
    expect(stats.year).toBe(2026);
    expect(stats.total).toBeGreaterThan(0);
    expect(stats.longWeekends.some((weekend) => weekend.start === '2026-12-24')).toBe(true);
  });

  it('returns empty stats for a year without data', () => {
    const stats = holidayStats(1990);
    expect(stats.total).toBe(0);
    expect(stats.longWeekends).toEqual([]);
  });
});

describe('longWeekendFor', () => {
  it('finds the long weekend containing a roster date', () => {
    expect(longWeekendFor({ fullDate: '25 Desember 2026' })?.start).toBe('2026-12-24');
  });

  it('returns null outside a long weekend', () => {
    expect(longWeekendFor({ fullDate: '9 Desember 2026' })).toBeNull();
  });
});

describe('holidayName', () => {
  it('translates known API names', () => {
    expect(holidayName({ name: 'Christmas Day' })).toBe('Hari Raya Natal');
  });

  it('keeps unknown names', () => {
    expect(holidayName({ name: 'Hari Antikorupsi Sedunia' })).toBe('Hari Antikorupsi Sedunia');
  });
});

describe('holidayTypeLabel', () => {
  it('labels joint holidays and national holidays', () => {
    expect(holidayTypeLabel({ isJointHoliday: true })).toBe('Cuti Bersama');
    expect(holidayTypeLabel({ isJointHoliday: false })).toBe('Libur Nasional');
  });
});

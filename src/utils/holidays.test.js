import { describe, expect, it } from 'vitest';
import { getHolidays, holidayTypeLabel } from './holidays.js';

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

describe('holidayTypeLabel', () => {
  it('labels joint holidays and national holidays', () => {
    expect(holidayTypeLabel({ isJointHoliday: true })).toBe('Cuti Bersama');
    expect(holidayTypeLabel({ isJointHoliday: false })).toBe('Libur Nasional');
  });
});

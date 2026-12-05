import { describe, expect, it } from 'vitest';
import { nextShift, reminderBody, shiftStart } from './reminder.js';

const item = (fullDate, time, extra = {}) => ({
  date: fullDate.split(' ').slice(0, 2).join(' '),
  fullDate,
  day: 'Sabtu',
  type: 'siang',
  label: 'Siang',
  time,
  partner: 'Solo',
  ...extra,
});

describe('shiftStart', () => {
  it('builds the start date from fullDate and time', () => {
    const start = shiftStart(item('5 Desember 2026', '15:00 - 23:00'));
    expect(start).toEqual(new Date(2026, 11, 5, 15, 0));
  });

  it('returns null for invalid data', () => {
    expect(shiftStart(item('kosong', '15:00 - 23:00'))).toBeNull();
    expect(shiftStart(item('5 Desember 2026', '-'))).toBeNull();
  });
});

describe('nextShift', () => {
  const roster = [
    item('4 Desember 2026', '15:00 - 23:00'),
    item('5 Desember 2026', '09:00 - 17:00'),
    item('6 Desember 2026', '23:00 - 07:00'),
  ];

  it('returns the earliest shift after now', () => {
    const result = nextShift(roster, new Date(2026, 11, 5, 8, 0));
    expect(result.item.fullDate).toBe('5 Desember 2026');
    expect(result.minutesUntil).toBe(60);
  });

  it('skips past shifts', () => {
    const result = nextShift(roster, new Date(2026, 11, 5, 18, 0));
    expect(result.item.fullDate).toBe('6 Desember 2026');
  });

  it('returns null when nothing is upcoming', () => {
    expect(nextShift(roster, new Date(2026, 11, 7))).toBeNull();
  });
});

describe('reminderBody', () => {
  it('formats a working shift', () => {
    expect(reminderBody(item('5 Desember 2026', '15:00 - 23:00'))).toBe('Siang 15:00 - 23:00 · Solo');
  });

  it('formats a day off', () => {
    expect(reminderBody(item('5 Desember 2026', '-', { type: 'libur', label: 'Libur' }))).toBe('Libur · Solo');
  });
});

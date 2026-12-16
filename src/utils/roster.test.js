import { describe, expect, it } from 'vitest';
import {
  filterBySearch,
  filterByWeek,
  shiftHours,
  sortRoster,
  toRosterItem,
  totalHours,
  workStatus,
} from './roster.js';

describe('toRosterItem', () => {
  it('builds a roster item from a form value', () => {
    expect(
      toRosterItem({ date: '2026-12-05', type: 'siang', startTime: '15:00', endTime: '23:00', partner: 'Solo' }),
    ).toEqual({
      date: '5 Des',
      fullDate: '5 Desember 2026',
      day: 'Sabtu',
      shortDay: 'Sab',
      week: 1,
      type: 'siang',
      label: 'Siang',
      time: '15:00 - 23:00',
      partner: 'Solo',
    });
  });

  it('clears time and partner for a day off', () => {
    const item = toRosterItem({ date: '2026-12-06', type: 'libur', startTime: '', endTime: '', partner: 'Solo' });
    expect(item.time).toBe('-');
    expect(item.partner).toBe('-');
  });

  it('uses a dash when partner is empty', () => {
    const item = toRosterItem({ date: '2026-12-07', type: 'office', startTime: '09:00', endTime: '17:00', partner: '  ' });
    expect(item.partner).toBe('-');
  });
});

describe('workStatus', () => {
  it('marks office and tengah as WFO', () => {
    expect(workStatus('office', 'Sabtu')).toBe('WFO');
    expect(workStatus('tengah', 'Minggu')).toBe('WFO');
  });

  it('marks siang and malam as WFH', () => {
    expect(workStatus('siang', 'Senin')).toBe('WFH');
    expect(workStatus('malam', 'Jumat')).toBe('WFH');
  });

  it('marks pagi as WFO on weekdays and WFH on weekends', () => {
    expect(workStatus('pagi', 'Senin')).toBe('WFO');
    expect(workStatus('pagi', 'Jumat')).toBe('WFO');
    expect(workStatus('pagi', 'Sabtu')).toBe('WFH');
    expect(workStatus('pagi', 'Minggu')).toBe('WFH');
  });

  it('returns no status for libur or unknown types', () => {
    expect(workStatus('libur', 'Senin')).toBeNull();
    expect(workStatus('lainnya', 'Senin')).toBeNull();
  });
});

describe('shiftHours', () => {
  it('counts a regular shift', () => {
    expect(shiftHours('09:00 - 17:00')).toBe(8);
  });

  it('counts a night shift across midnight', () => {
    expect(shiftHours('23:00 - 07:00')).toBe(8);
  });

  it('returns zero for a day off or invalid time', () => {
    expect(shiftHours('-')).toBe(0);
    expect(shiftHours('')).toBe(0);
  });
});

describe('totalHours', () => {
  it('sums the month', () => {
    expect(totalHours([{ time: '09:00 - 17:00' }, { time: '15:00 - 23:00' }, { time: '-' }])).toBe(16);
  });
});

describe('filterByWeek', () => {
  const roster = [
    { date: '1 Des', week: 1 },
    { date: '7 Des', week: 1 },
    { date: '8 Des', week: 2 },
  ];

  it('returns all items for all', () => {
    expect(filterByWeek(roster, 'all')).toHaveLength(3);
  });

  it('matches numeric and string weeks', () => {
    expect(filterByWeek(roster, 2)).toEqual([roster[2]]);
    expect(filterByWeek(roster, '1')).toEqual([roster[0], roster[1]]);
  });
});

describe('filterBySearch', () => {
  const roster = [
    { date: '5 Des', fullDate: '5 Desember 2026', day: 'Sabtu', type: 'libur', label: 'Libur', time: '-', partner: '-' },
    { date: '6 Des', fullDate: '6 Desember 2026', day: 'Minggu', type: 'office', label: 'Office', time: '09:00 - 17:00', partner: 'Solo' },
  ];

  it('returns all items for an empty term', () => {
    expect(filterBySearch(roster, '  ')).toHaveLength(2);
  });

  it('matches partner and shift label case-insensitively', () => {
    expect(filterBySearch(roster, 'solo')).toEqual([roster[1]]);
    expect(filterBySearch(roster, 'LIBUR')).toEqual([roster[0]]);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterBySearch(roster, 'xyz')).toEqual([]);
  });
});

describe('sortRoster', () => {
  it('sorts by fullDate without mutating the input', () => {
    const input = [
      { fullDate: '5 Desember 2026', time: '15:00 - 23:00' },
      { fullDate: '1 Januari 2027', time: '23:00 - 07:00' },
      { fullDate: '1 Desember 2026', time: '09:00 - 17:00' },
    ];
    const sorted = sortRoster(input);
    expect(sorted.map((item) => item.fullDate)).toEqual([
      '1 Desember 2026',
      '5 Desember 2026',
      '1 Januari 2027',
    ]);
    expect(input[0].fullDate).toBe('5 Desember 2026');
  });
});

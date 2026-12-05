import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useRoster } from './useRoster.js';

beforeEach(() => {
  localStorage.clear();
});

describe('useRoster', () => {
  it('loads the default roster without isToday flags', () => {
    const { result } = renderHook(() => useRoster());
    expect(result.current.roster.length).toBeGreaterThan(0);
    expect(result.current.roster.some((item) => 'isToday' in item)).toBe(false);
  });

  it('strips stale isToday flags from localStorage', () => {
    localStorage.setItem(
      'jadwal_roster',
      JSON.stringify([{ date: '5 Des', fullDate: '5 Desember 2026', type: 'libur', isToday: true }]),
    );
    const { result } = renderHook(() => useRoster());
    expect(result.current.roster).toEqual([{ date: '5 Des', fullDate: '5 Desember 2026', type: 'libur' }]);
  });

  it('strips isToday when saving', () => {
    const { result } = renderHook(() => useRoster());
    act(() => {
      result.current.saveRoster([{ date: '5 Des', fullDate: '5 Desember 2026', type: 'libur', isToday: true }]);
    });
    expect(JSON.parse(localStorage.getItem('jadwal_roster'))[0]).not.toHaveProperty('isToday');
  });
});

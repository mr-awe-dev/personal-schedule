import { beforeEach, describe, expect, it } from 'vitest';
import { readStorage, writeStorage } from './storage.js';

beforeEach(() => {
  localStorage.clear();
});

describe('storage', () => {
  it('returns the fallback for a missing key', () => {
    expect(readStorage('missing', 'fallback')).toBe('fallback');
  });

  it('writes and reads a value', () => {
    expect(writeStorage('key', 'value')).toBe(true);
    expect(readStorage('key')).toBe('value');
  });
});

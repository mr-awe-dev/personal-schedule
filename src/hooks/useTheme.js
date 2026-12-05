import { useEffect, useState } from 'react';
import { LOCALSTORAGE_KEYS, DEFAULT_THEME } from '../utils/constants.js';
import { readStorage, writeStorage } from '../utils/storage.js';

function preferredTheme() {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return DEFAULT_THEME;
}

function loadTheme() {
  return readStorage(LOCALSTORAGE_KEYS.theme) || preferredTheme();
}

export function useTheme() {
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage(LOCALSTORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return { theme, toggleTheme };
}

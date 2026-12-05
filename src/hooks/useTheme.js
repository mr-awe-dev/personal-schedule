import { useEffect, useState } from 'react';
import { LOCALSTORAGE_KEYS, DEFAULT_THEME } from '../utils/constants.js';

function loadTheme() {
  try {
    return localStorage.getItem(LOCALSTORAGE_KEYS.theme) || DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(LOCALSTORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return { theme, toggleTheme };
}

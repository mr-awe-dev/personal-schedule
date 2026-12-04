import { useState, useEffect } from 'react';
import { LOCALSTORAGE_KEYS, DEFAULT_THEME } from '../utils/constants.js';

export function useTheme() {
  const [theme, setTheme] = useState(DEFAULT_THEME);

  useEffect(() => {
    const saved = localStorage.getItem(LOCALSTORAGE_KEYS.theme);
    const initial = saved || DEFAULT_THEME;
    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(LOCALSTORAGE_KEYS.theme, next);
  };

  return { theme, toggleTheme };
}

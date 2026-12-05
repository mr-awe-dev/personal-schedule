import { useState, useEffect } from 'react';
import { LOCALSTORAGE_KEYS } from '../utils/constants.js';
import defaultRoster from '../assets/defaultRoster.json';

export function useRoster() {
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(true);

  const clean = (list) => list.map(({ isToday, ...rest }) => rest);

  useEffect(() => {
    const saved = localStorage.getItem(LOCALSTORAGE_KEYS.roster);
    if (saved) {
      try {
        setRoster(clean(JSON.parse(saved)));
      } catch {
        setRoster(clean(defaultRoster));
      }
    } else {
      setRoster(clean(defaultRoster));
    }
    setLoading(false);
  }, []);

  const saveRoster = (next) => {
    const cleaned = clean(next);
    setRoster(cleaned);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(cleaned));
  };

  const resetRoster = () => {
    setRoster(defaultRoster);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(defaultRoster));
  };

  return { roster, loading, saveRoster, resetRoster };
}

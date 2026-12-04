import { useState, useEffect } from 'react';
import { LOCALSTORAGE_KEYS } from '../utils/constants.js';
import defaultRoster from '../assets/defaultRoster.json';

export function useRoster() {
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(LOCALSTORAGE_KEYS.roster);
    if (saved) {
      try {
        setRoster(JSON.parse(saved));
      } catch {
        setRoster(defaultRoster);
      }
    } else {
      setRoster(defaultRoster);
    }
    setLoading(false);
  }, []);

  const saveRoster = (next) => {
    setRoster(next);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(next));
  };

  const resetRoster = () => {
    setRoster(defaultRoster);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(defaultRoster));
  };

  return { roster, loading, saveRoster, resetRoster };
}

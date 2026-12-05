import { useState } from 'react';
import { LOCALSTORAGE_KEYS } from '../utils/constants.js';
import defaultRoster from '../assets/defaultRoster.json';

const clean = (list) => list.map(({ isToday: _isToday, ...rest }) => rest);

function loadRoster() {
  try {
    const saved = localStorage.getItem(LOCALSTORAGE_KEYS.roster);
    if (!saved) return clean(defaultRoster);
    return clean(JSON.parse(saved));
  } catch {
    return clean(defaultRoster);
  }
}

export function useRoster() {
  const [roster, setRoster] = useState(loadRoster);

  const saveRoster = (next) => {
    const cleaned = clean(next);
    setRoster(cleaned);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(cleaned));
  };

  const resetRoster = () => {
    const cleaned = clean(defaultRoster);
    setRoster(cleaned);
    localStorage.setItem(LOCALSTORAGE_KEYS.roster, JSON.stringify(cleaned));
  };

  return { roster, saveRoster, resetRoster };
}

import { useState } from 'react';
import { LOCALSTORAGE_KEYS } from '../utils/constants.js';
import { readStorage, writeStorage } from '../utils/storage.js';
import defaultRoster from '../assets/defaultRoster.json';

const clean = (list) => list.map(({ isToday: _isToday, ...rest }) => rest);

function loadRoster() {
  try {
    const saved = readStorage(LOCALSTORAGE_KEYS.roster);
    return saved ? clean(JSON.parse(saved)) : clean(defaultRoster);
  } catch {
    return clean(defaultRoster);
  }
}

export function useRoster() {
  const [roster, setRoster] = useState(loadRoster);

  const saveRoster = (next) => {
    const cleaned = clean(next);
    setRoster(cleaned);
    writeStorage(LOCALSTORAGE_KEYS.roster, JSON.stringify(cleaned));
  };

  const resetRoster = () => {
    const cleaned = clean(defaultRoster);
    setRoster(cleaned);
    writeStorage(LOCALSTORAGE_KEYS.roster, JSON.stringify(cleaned));
  };

  return { roster, saveRoster, resetRoster };
}

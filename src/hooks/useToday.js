import { useEffect, useState } from 'react';
import { todayIso, todayKey } from '../utils/date.js';

export function useToday() {
  const [today, setToday] = useState(() => ({ key: todayKey(), iso: todayIso() }));

  useEffect(() => {
    const update = () =>
      setToday((prev) => {
        const next = { key: todayKey(), iso: todayIso() };
        return prev.key === next.key && prev.iso === next.iso ? prev : next;
      });
    const timer = setInterval(update, 60_000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return today;
}

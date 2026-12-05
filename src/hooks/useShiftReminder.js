import { useEffect, useMemo, useState } from 'react';
import { LOCALSTORAGE_KEYS } from '../utils/constants.js';
import { nextShift, reminderBody, REMINDER_MINUTES } from '../utils/reminder.js';

const supportsNotification = () => typeof window !== 'undefined' && 'Notification' in window;

const readNotified = () => {
  try {
    return localStorage.getItem(LOCALSTORAGE_KEYS.notified);
  } catch {
    return null;
  }
};

const writeNotified = (key) => {
  try {
    localStorage.setItem(LOCALSTORAGE_KEYS.notified, key);
  } catch {
    // storage penuh atau diblokir: reminder tetap jalan di sesi ini
  }
};

async function showNotification(title, body) {
  const options = { body, icon: '/icons/icon-192.png', badge: '/icons/icon-192.png' };
  if ('serviceWorker' in navigator) {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      await registration.showNotification(title, options);
      return;
    }
  }
  new Notification(title, options);
}

export function useShiftReminder(roster) {
  const [now, setNow] = useState(() => new Date());
  const [permission, setPermission] = useState(() =>
    supportsNotification() ? Notification.permission : 'unsupported',
  );

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const next = useMemo(() => nextShift(roster, now), [roster, now]);

  useEffect(() => {
    if (!next || next.minutesUntil > REMINDER_MINUTES || permission !== 'granted') return;
    const key = `${next.item.fullDate}-${next.item.time}`;
    if (readNotified() === key) return;
    writeNotified(key);
    showNotification('Shift dalam 60 menit', reminderBody(next.item)).catch(() => {
      // notifikasi gagal (izin dicabut atau browser tidak mendukung)
    });
  }, [next, permission]);

  const requestPermission = async () => {
    if (!supportsNotification()) return;
    const result = await Notification.requestPermission();
    setPermission(result);
  };

  return { next, permission, requestPermission };
}

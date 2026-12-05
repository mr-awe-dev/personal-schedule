import { REMINDER_MINUTES } from '../utils/reminder.js';

const formatStart = (date) =>
  date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');

export default function ReminderBanner({ next, permission, onRequestPermission }) {
  if (!next) return null;

  const soon = next.minutesUntil <= REMINDER_MINUTES;
  const time = formatStart(next.start);

  return (
    <div
      className={`mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2 text-sm ${
        soon
          ? 'border-orange-200 bg-orange-50 text-orange-800'
          : 'border-gray-200 bg-white/80 text-slate-600'
      }`}
    >
      <span>
        <strong className="font-bold">Shift berikutnya:</strong> {next.item.day}, {next.item.fullDate} ·{' '}
        {next.item.type === 'libur' ? 'Libur' : `${next.item.label} ${next.item.time}`} ({time})
        {soon && <span className="ml-2 font-bold">· dalam {next.minutesUntil} menit</span>}
      </span>
      {permission === 'default' && (
        <button
          onClick={onRequestPermission}
          className="rounded-lg border border-orange-300 bg-white px-3 py-1 text-xs font-semibold text-orange-700 hover:bg-orange-100"
        >
          Aktifkan notifikasi
        </button>
      )}
      {permission === 'denied' && <span className="text-xs text-slate-400">Notifikasi diblokir browser</span>}
      {permission === 'granted' && soon && <span className="text-xs font-semibold">Notifikasi aktif</span>}
    </div>
  );
}

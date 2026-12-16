import { useEffect, useRef } from 'react';
import { getHolidays, holidayName, holidayTypeLabel, longWeekendFor } from '../utils/holidays.js';
import { trapFocus } from '../utils/a11y.js';
import { workStatus } from '../utils/roster.js';
import WorkStatusBadge from './WorkStatusBadge.jsx';

const SHIFT_CLASS = {
  office: 'bg-office-bg text-office-fg border-office-ring',
  pagi: 'bg-pagi-bg text-pagi-fg border-pagi-ring',
  tengah: 'bg-tengah-bg text-tengah-fg border-tengah-ring',
  siang: 'bg-siang-bg text-siang-fg border-siang-ring',
  malam: 'bg-malam-bg text-malam-fg border-malam-ring',
  libur: 'bg-libur-bg text-libur-fg border-libur-ring',
};

export default function DetailModal({ isOpen, onClose, item, onEdit, onDelete }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const node = dialogRef.current;
    node?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      else trapFocus(e, node);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;
  const shiftClass = SHIFT_CLASS[item.type] || SHIFT_CLASS.libur;
  const holidays = getHolidays(item);
  const longWeekend = longWeekendFor(item);
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-slate-900/55 backdrop-blur-sm transition-opacity duration-200"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white/95 backdrop-blur-md p-5 shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xl font-extrabold tracking-tight">{item.fullDate}</div>
            <div className="text-sm text-slate-500">{item.day} &middot; Minggu ke-{item.week}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded border border-gray-200 bg-gray-50 text-slate-700 text-sm font-bold grid place-items-center hover:bg-gray-100 transition-colors" aria-label="Tutup">&times;</button>
        </div>
        <div className={`px-2 py-1 rounded-lg font-bold text-xs border ${shiftClass}`}>
          Shift {item.label}
        </div>
        <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
          {workStatus(item.type, item.day) && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Status Kerja</span>
              <WorkStatusBadge type={item.type} day={item.day} />
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Jam Kerja</span>
            <strong className="font-mono text-slate-600">{item.time === '-' ? 'Tidak ada jadwal' : item.time + ' WIB'}</strong>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Durasi Shift</span>
            <strong>{item.type === 'libur' ? '0 Jam (Libur)' : '8 Jam Kerja'}</strong>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Partner Tim</span>
            <strong>{item.partner === '-' ? 'Tidak ada' : item.partner}</strong>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Catatan</span>
            <strong>{item.otherMonth ? 'Periode transisi kalender Desember' : item.type === 'libur' ? 'Hari libur terjadwal' : 'Jadwal operasional aktif'}</strong>
          </div>
          {holidays.length > 0 && (
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-slate-500">Hari Libur</span>
              <strong className="text-right">{holidays.map((holiday) => `${holidayTypeLabel(holiday)}: ${holidayName(holiday)}`).join(', ')}</strong>
            </div>
          )}
          {longWeekend && (
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-slate-500">Libur Panjang</span>
              <strong className="text-right">{longWeekend.start} s.d. {longWeekend.end} ({longWeekend.days} hari)</strong>
            </div>
          )}
        </div>
        <div className="mt-4 flex justify-end gap-2 border-t border-gray-100 pt-4">
          <button
            onClick={onDelete}
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors"
          >
            Hapus
          </button>
          <button
            onClick={onEdit}
            className="rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Ubah
          </button>
        </div>
      </div>
    </div>
  );
}

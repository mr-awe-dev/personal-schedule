import { useEffect, useRef, useState } from 'react';
import { SHIFT_TYPES } from '../utils/constants.js';
import { SHIFT_TIMES } from '../utils/roster.js';
import { toIsoDate } from '../utils/date.js';
import { trapFocus } from '../utils/a11y.js';

const fieldClass =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500';
const labelClass = 'mb-1 block text-xs font-bold uppercase tracking-wider text-slate-400';

export default function ShiftFormModal({ initialItem, defaultDate, onClose, onSubmit }) {
  const formRef = useRef(null);
  const initialTimes = SHIFT_TIMES[initialItem?.type ?? 'office'] ?? SHIFT_TIMES.office;
  const parsedTime = initialItem && initialItem.time.includes(' - ') ? initialItem.time.split(' - ') : null;
  const [date, setDate] = useState(() => (initialItem ? (toIsoDate(initialItem) ?? defaultDate) : defaultDate));
  const [type, setType] = useState(initialItem?.type ?? 'office');
  const [startTime, setStartTime] = useState(parsedTime?.[0] || initialTimes.start || '');
  const [endTime, setEndTime] = useState(parsedTime?.[1] || initialTimes.end || '');
  const [partner, setPartner] = useState(initialItem && initialItem.partner !== '-' ? initialItem.partner : '');

  useEffect(() => {
    const node = formRef.current;
    node?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      else trapFocus(e, node);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const isOff = type === 'libur';

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const times = SHIFT_TIMES[nextType];
    if (times) {
      setStartTime(times.start);
      setEndTime(times.end);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date) return;
    onSubmit({ date, type, startTime, endTime, partner });
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-slate-900/55 backdrop-blur-sm"
    >
      <form
        ref={formRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-label={initialItem ? 'Ubah shift' : 'Tambah shift'}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white/95 p-5 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight">{initialItem ? 'Ubah Shift' : 'Tambah Shift'}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded border border-gray-200 bg-gray-50 text-slate-700 text-sm font-bold grid place-items-center hover:bg-gray-100 transition-colors"
            aria-label="Tutup"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className={labelClass} htmlFor="shift-date">Tanggal</label>
            <input
              id="shift-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={fieldClass}
              required
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="shift-type">Jenis Shift</label>
            <select
              id="shift-type"
              value={type}
              onChange={(e) => handleTypeChange(e.target.value)}
              className={fieldClass}
            >
              {SHIFT_TYPES.map((shift) => (
                <option key={shift.key} value={shift.key}>{shift.label}</option>
              ))}
            </select>
          </div>

          {!isOff && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="shift-start">Jam Mulai</label>
                <input
                  id="shift-start"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className={fieldClass}
                  required
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="shift-end">Jam Selesai</label>
                <input
                  id="shift-end"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className={fieldClass}
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className={labelClass} htmlFor="shift-partner">Partner Shift</label>
            <input
              id="shift-partner"
              type="text"
              value={partner}
              onChange={(e) => setPartner(e.target.value)}
              className={fieldClass}
              placeholder="Nama partner (opsional)"
              disabled={isOff}
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            className="rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}

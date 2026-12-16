import { useMemo, useState } from 'react';
import TableRow from './TableRow.jsx';
import { isToday as isTodayItem, parseFullDate } from '../utils/date.js';
import { workStatus } from '../utils/roster.js';

const COLUMNS = [
  { key: 'date', label: 'Tanggal' },
  { key: 'day', label: 'Hari' },
  { key: 'type', label: 'Jenis Shift' },
  { key: 'time', label: 'Jam Operasional' },
  { key: 'partner', label: 'Partner Shift' },
  { key: 'status', label: 'Status' },
];

export default function TableView({ roster, filter, onRowClick, todayKey }) {
  const [sortKey, setSortKey] = useState('date');
  const [direction, setDirection] = useState('asc');

  const filtered = filter === 'all' ? roster : roster.filter((d) => d.type === filter);

  const sorted = useMemo(() => {
    const value = (item) => {
      if (sortKey === 'date') {
        const parsed = parseFullDate(item.fullDate);
        return parsed ? new Date(parsed.year, parsed.month, parsed.day).getTime() : 0;
      }
      if (sortKey === 'status') return workStatus(item.type, item.day) ?? '';
      return String(item[sortKey] ?? '').toLowerCase();
    };
    const factor = direction === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const first = value(a);
      const second = value(b);
      if (first < second) return -1 * factor;
      if (first > second) return 1 * factor;
      return 0;
    });
  }, [filtered, sortKey, direction]);

  const toggleSort = (key) => {
    if (key === sortKey) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setDirection('asc');
    }
  };

  return (
    <section className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md overflow-hidden shadow-md">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  aria-sort={
                    sortKey === column.key ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'
                  }
                  className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100"
                >
                  <button
                    type="button"
                    onClick={() => toggleSort(column.key)}
                    className="inline-flex items-center gap-1 uppercase tracking-tighter hover:text-slate-600"
                  >
                    {column.label}
                    {sortKey === column.key && <span aria-hidden="true">{direction === 'asc' ? '↑' : '↓'}</span>}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="px-4 py-8 text-center text-sm text-slate-500">
                  Tidak ada jadwal pada bulan atau filter ini.
                </td>
              </tr>
            )}
            {sorted.map((item, idx) => (
              <TableRow
                key={item.date + idx}
                item={item}
                onClick={onRowClick}
                isToday={isTodayItem(item, todayKey)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

import TableRow from './TableRow.jsx';
import { isToday as isTodayItem } from '../utils/date.js';

export default function TableView({ roster, filter, onRowClick, todayKey }) {
  const filtered = filter === 'all' ? roster : roster.filter((d) => d.type === filter);
  return (
    <section className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md overflow-hidden shadow-md">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Tanggal</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Hari</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Jenis Shift</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Jam Operasional</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-tighter text-slate-400 border-b border-gray-100">Partner Shift</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, idx) => {
              const realIdx = roster.indexOf(item);
              return <TableRow key={item.date + idx} item={item} idx={realIdx} onClick={onRowClick} isToday={isTodayItem(item, todayKey)} />;
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

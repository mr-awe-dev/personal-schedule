import DayCard from './DayCard.jsx';

const WEEKDAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export default function CalendarView({ roster, filter, onDayClick, todayKey }) {
  const offset = roster.length > 0 ? Math.max(0, WEEKDAYS.indexOf(roster[0].day)) : 0;
  return (
    <main className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md overflow-hidden shadow-md">
      <div className="hidden lg:grid grid-cols-7 bg-gray-50 border-b border-gray-100">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-2 text-center text-xs font-bold uppercase tracking-wider text-slate-400">{d}</div>
        ))}
      </div>
      {roster.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500">
          Tidak ada jadwal pada bulan atau filter ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7">
          {Array.from({ length: offset }, (_, i) => (
            <div key={`blank-${i}`} className="hidden lg:block min-h-[118px] border-b border-r border-gray-100 bg-gray-50/20" />
          ))}
          {roster.map((item, idx) => (
            <DayCard key={item.date + idx} item={item} filter={filter} onClick={onDayClick} todayKey={todayKey} />
          ))}
        </div>
      )}
    </main>
  );
}

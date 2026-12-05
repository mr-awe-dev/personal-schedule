import DayCard from './DayCard.jsx';

const WEEKDAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export default function CalendarView({ roster, filter, onDayClick, todayKey }) {
  return (
    <main className="rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md overflow-hidden shadow-md">
      <div className="hidden lg:grid grid-cols-7 bg-gray-50 border-b border-gray-100">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-2 text-center text-xs font-bold uppercase tracking-wider text-slate-400">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7">
        {roster.map((item, idx) => (
          <DayCard key={item.date + idx} item={item} filter={filter} idx={idx} onClick={onDayClick} todayKey={todayKey} />
        ))}
      </div>
    </main>
  );
}

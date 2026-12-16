import { isToday } from '../utils/date.js';
import { getHolidays, holidayName, holidayTypeLabel } from '../utils/holidays.js';
import WorkStatusBadge from './WorkStatusBadge.jsx';

const SHIFT_CLASS = {
  office: 'bg-office-bg text-office-fg border-office-ring',
  pagi: 'bg-pagi-bg text-pagi-fg border-pagi-ring',
  tengah: 'bg-tengah-bg text-tengah-fg border-tengah-ring',
  siang: 'bg-siang-bg text-siang-fg border-siang-ring',
  malam: 'bg-malam-bg text-malam-fg border-malam-ring',
  libur: 'bg-libur-bg text-libur-fg border-libur-ring',
};

export default function DayCard({ item, filter, onClick, todayKey }) {
  const isDimmed = filter !== 'all' && item.type !== filter;
  const todayFlag = isToday(item, todayKey);
  const holidays = getHolidays(item);
  const shiftClass = SHIFT_CLASS[item.type] || SHIFT_CLASS.libur;
  return (
    <div
      onClick={() => onClick(item)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(item); }}
      role="button"
      tabIndex={0}
      className={`min-h-[118px] p-3 flex flex-col justify-between cursor-pointer relative transition-all duration-200 hover:z-10 hover:-translate-y-1 hover:shadow-md hover:rounded-lg border-b border-r border-gray-100 ${
        item.otherMonth ? 'bg-gray-50/40' : ''
      } ${isDimmed ? 'opacity-20 grayscale-60 hover:opacity-85 hover:grayscale-0' : ''} ${todayFlag ? 'bg-blue-50/50 ring-1 ring-blue-500' : ''}`}
      aria-label={`Shift ${item.label} ${item.time}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-sm font-extrabold tracking-tight ${holidays.length > 0 ? 'text-red-600' : ''}`}>{item.date}<span className="lg:hidden text-xs font-medium text-slate-400"> · {item.shortDay}</span></span>
        <div className="flex items-center gap-1">
          <WorkStatusBadge type={item.type} day={item.day} />
          {todayFlag && (
            <span className="text-[10px] font-extrabold uppercase tracking-tighter px-1.5 py-0.5 rounded bg-blue-600 text-white">Hari Ini</span>
          )}
        </div>
      </div>
      <div className="flex-1">
        <div className={`px-2 py-1 rounded-lg font-bold text-xs border ${shiftClass}`}>
          {item.label}
          {item.time !== '-' && <span className="block text-[10px] font-semibold mt-0.5 font-mono text-slate-600">{item.time}</span>}
        </div>
        {holidays.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {holidays.map((holiday) => (
              <span
                key={`${holiday.date}-${holiday.name}`}
                title={`${holidayTypeLabel(holiday)}: ${holidayName(holiday)}`}
                className={`inline-block max-w-full truncate rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                  holiday.isJointHoliday
                    ? 'bg-orange-50 text-orange-700 border-orange-100'
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                {holidayTypeLabel(holiday)}: {holidayName(holiday)}
              </span>
            ))}
          </div>
        )}
        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500 whitespace-nowrap overflow-hidden text-ellipsis">
          {item.type !== 'libur' ? (
            <>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
              {item.partner}
            </>
          ) : (
            'Istirahat / Off'
          )}
        </div>
      </div>
    </div>
  );
}

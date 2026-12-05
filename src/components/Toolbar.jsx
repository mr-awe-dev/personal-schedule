import FilterBar from './FilterBar.jsx';
import ViewSwitcher from './ViewSwitcher.jsx';
import { monthLabel } from '../utils/date.js';

export default function Toolbar({
  currentFilter,
  onFilter,
  currentView,
  onView,
  totalDays,
  monthHours,
  holidaySummary,
  searchTerm,
  onSearchChange,
  weeks,
  weekFilter,
  onWeekChange,
  onExport,
  months,
  activeMonth,
  onMonthChange,
  onAddShift,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div className="flex flex-wrap items-center gap-2">
        <FilterBar currentFilter={currentFilter} onFilter={onFilter} total={totalDays} />
        <select
          value={activeMonth}
          onChange={(e) => onMonthChange(e.target.value)}
          aria-label="Pilih bulan"
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          {months.map((month) => (
            <option key={month} value={month}>
              {monthLabel(month)}
            </option>
          ))}
        </select>
        <span className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500">
          {Number.isInteger(monthHours) ? monthHours : monthHours.toFixed(1)} jam
        </span>
        {holidaySummary.total > 0 && (
          <span
            title={holidaySummary.longWeekends.map((weekend) => `${weekend.start} - ${weekend.end}`).join(', ')}
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700"
          >
            {holidaySummary.total} libur · {holidaySummary.longWeekends.length} libur panjang
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari partner/shift..."
          aria-label="Cari jadwal"
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        />
        <select
          value={weekFilter}
          onChange={(e) => onWeekChange(e.target.value)}
          aria-label="Pilih minggu"
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <option value="all">Semua minggu</option>
          {weeks.map((week) => (
            <option key={week} value={week}>Minggu {week}</option>
          ))}
        </select>
        <select
          value=""
          onChange={(e) => onExport(e.target.value)}
          aria-label="Ekspor jadwal"
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <option value="" disabled>Ekspor...</option>
          <option value="json">JSON</option>
          <option value="csv">CSV</option>
          <option value="ics">ICS (kalender)</option>
        </select>
        <button
          onClick={onAddShift}
          className="rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
        >
          + Tambah Shift
        </button>
        <ViewSwitcher currentView={currentView} onView={onView} />
      </div>
    </div>
  );
}

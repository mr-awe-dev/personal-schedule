import { useMemo, useState } from 'react';
import { useRoster } from './hooks/useRoster.js';
import { useTheme } from './hooks/useTheme.js';
import { useShiftReminder } from './hooks/useShiftReminder.js';
import { useToday } from './hooks/useToday.js';
import Header from './components/Header.jsx';
import ReminderBanner from './components/ReminderBanner.jsx';
import StatsRow from './components/StatsRow.jsx';
import Toolbar from './components/Toolbar.jsx';
import CalendarView from './components/CalendarView.jsx';
import TableView from './components/TableView.jsx';
import DetailModal from './components/DetailModal.jsx';
import ShiftFormModal from './components/ShiftFormModal.jsx';
import { SHIFT_TYPES } from './utils/constants.js';
import {
  daysInMonth,
  isToday,
  monthKeyFromDate,
  monthKeyFromFullDate,
  monthLabel,
  monthShort,
  todayIso,
} from './utils/date.js';
import { sortRoster, toRosterItem, totalHours, filterBySearch, filterByWeek } from './utils/roster.js';
import { exportRoster } from './utils/export.js';
import { holidayStats } from './utils/holidays.js';

const SHIFT_DESCRIPTIONS = {
  office: '09:00 - 17:00',
  pagi: '07:00 - 15:00',
  tengah: '10:30 - 18:30',
  siang: '15:00 - 23:00',
  malam: '23:00 - 07:00',
  libur: 'Off duty',
};

export default function App() {
  const { roster, saveRoster, resetRoster } = useRoster();
  const { theme, toggleTheme } = useTheme();
  const { next, permission, requestPermission } = useShiftReminder(roster);
  const { key: today, iso: todayIsoValue } = useToday();
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentView, setCurrentView] = useState('calendar');
  const [searchTerm, setSearchTerm] = useState('');
  const [weekFilter, setWeekFilter] = useState('all');
  const [activeMonth, setActiveMonth] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const todayItem = roster.find((d) => isToday(d, today, todayIsoValue));

  const months = useMemo(() => {
    const keys = new Set();
    for (const item of roster) {
      const key = monthKeyFromFullDate(item);
      if (key) keys.add(key);
    }
    return [...keys].sort();
  }, [roster]);

  const currentMonth = monthKeyFromDate();
  const defaultMonth = months.includes(currentMonth) ? currentMonth : (months[0] ?? currentMonth);
  const activeMonthKey = activeMonth && months.includes(activeMonth) ? activeMonth : defaultMonth;

  const monthData = useMemo(
    () => roster.filter((item) => monthKeyFromFullDate(item) === activeMonthKey),
    [roster, activeMonthKey],
  );

  const visibleData = useMemo(
    () => filterBySearch(filterByWeek(monthData, weekFilter), searchTerm),
    [monthData, weekFilter, searchTerm],
  );

  const weeks = useMemo(() => [...new Set(monthData.map((item) => item.week))].sort((a, b) => a - b), [monthData]);

  const shortMonth = monthShort(activeMonthKey);
  const monthHours = totalHours(monthData);
  const holidaySummary = holidayStats(Number(activeMonthKey.slice(0, 4)));
  const stats = [
    {
      key: 'all',
      title: `Masuk (${shortMonth})`,
      count: monthData.filter((d) => d.type !== 'libur').length,
      suffix: ' Hari',
      desc: `Dari ${daysInMonth(activeMonthKey)} hari ${shortMonth}`,
    },
    ...SHIFT_TYPES.map((shift) => ({
      key: shift.key,
      title: shift.key === 'libur' ? `Libur (${shortMonth})` : shift.label,
      count: monthData.filter((d) => d.type === shift.key).length,
      suffix: shift.key === 'libur' ? ' Hari' : undefined,
      desc: SHIFT_DESCRIPTIONS[shift.key],
    })),
  ];

  const closeOverlays = () => {
    setSelectedItem(null);
    setFormOpen(false);
    setEditingItem(null);
  };

  const handleUpload = (newRoster) => {
    if (!window.confirm('Upload akan menimpa seluruh jadwal saat ini. Lanjutkan?')) return false;
    saveRoster(sortRoster(newRoster));
    setActiveMonth(monthKeyFromFullDate(newRoster[0]) ?? null);
    closeOverlays();
    return true;
  };

  const handleReset = () => {
    resetRoster();
    closeOverlays();
  };

  const handleSaveShift = (form) => {
    const item = toRosterItem(form);
    const duplicate = roster.find((existing) => existing.fullDate === item.fullDate && existing !== editingItem);
    if (duplicate && !window.confirm(`${item.fullDate} sudah punya shift. Timpa?`)) return;
    const base = duplicate ? roster.filter((existing) => existing !== duplicate) : roster;
    const next = editingItem
      ? base.map((existing) => (existing === editingItem ? item : existing))
      : [...base, item];
    saveRoster(sortRoster(next));
    setActiveMonth(monthKeyFromFullDate(item));
    closeOverlays();
  };

  const handleDeleteShift = () => {
    if (!selectedItem) return;
    if (!window.confirm(`Hapus shift ${selectedItem.fullDate}?`)) return;
    saveRoster(roster.filter((item) => item !== selectedItem));
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 p-4 md:p-6 font-sans transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onUpload={handleUpload}
          resetRoster={handleReset}
          todayItem={todayItem}
          todayKey={today}
          monthLabelText={monthLabel(activeMonthKey)}
        />
        <ReminderBanner next={next} permission={permission} onRequestPermission={requestPermission} />
        <StatsRow stats={stats} currentFilter={currentFilter} onFilter={setCurrentFilter} />
        <Toolbar
          currentFilter={currentFilter}
          onFilter={setCurrentFilter}
          currentView={currentView}
          onView={setCurrentView}
          totalDays={visibleData.length}
          monthHours={monthHours}
          holidaySummary={holidaySummary}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          weeks={weeks}
          weekFilter={weekFilter}
          onWeekChange={setWeekFilter}
          onExport={(format) => exportRoster(visibleData, format, todayIso())}
          months={months}
          activeMonth={activeMonthKey}
          onMonthChange={(month) => {
            setActiveMonth(month);
            setWeekFilter('all');
          }}
          onAddShift={() => {
            setEditingItem(null);
            setFormOpen(true);
          }}
        />
        {currentView === 'calendar' ? (
          <CalendarView roster={visibleData} filter={currentFilter} onDayClick={setSelectedItem} todayKey={today} />
        ) : (
          <TableView roster={visibleData} filter={currentFilter} onRowClick={setSelectedItem} todayKey={today} />
        )}
        <DetailModal
          isOpen={Boolean(selectedItem)}
          onClose={() => setSelectedItem(null)}
          item={selectedItem}
          onEdit={() => {
            setEditingItem(selectedItem);
            setSelectedItem(null);
            setFormOpen(true);
          }}
          onDelete={handleDeleteShift}
        />
        {formOpen && (
          <ShiftFormModal
            initialItem={editingItem}
            defaultDate={todayIso().startsWith(activeMonthKey) ? todayIso() : `${activeMonthKey}-01`}
            onClose={() => {
              setFormOpen(false);
              setEditingItem(null);
            }}
            onSubmit={handleSaveShift}
          />
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useRoster } from './hooks/useRoster.js';
import { useTheme } from './hooks/useTheme.js';
import Header from './components/Header.jsx';
import StatsRow from './components/StatsRow.jsx';
import Toolbar from './components/Toolbar.jsx';
import CalendarView from './components/CalendarView.jsx';
import TableView from './components/TableView.jsx';
import DetailModal from './components/DetailModal.jsx';
import { todayKey, isToday } from './utils/date.js';

export default function App() {
  const { roster, loading, saveRoster, resetRoster } = useRoster();
  const { theme, toggleTheme } = useTheme();
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentView, setCurrentView] = useState('calendar');
  const [modalIdx, setModalIdx] = useState(null);

  const decData = roster.filter((d) => !d.otherMonth);
  const today = todayKey();
  const todayItem = roster.find((d) => isToday(d, today));

  const stats = [
    { key: 'all', title: 'Masuk (Des)', count: decData.filter((d) => d.type !== 'libur').length, suffix: ' Hari', desc: 'Dari 31 hari Des' },
    { key: 'office', title: 'Office', count: decData.filter((d) => d.type === 'office').length, desc: '09:00 - 17:00' },
    { key: 'pagi', title: 'Pagi', count: decData.filter((d) => d.type === 'pagi').length, desc: '07:00 - 15:00' },
    { key: 'tengah', title: 'Tengah', count: decData.filter((d) => d.type === 'tengah').length, desc: '10:30 - 18:30' },
    { key: 'siang', title: 'Siang', count: decData.filter((d) => d.type === 'siang').length, desc: '15:00 - 23:00' },
    { key: 'malam', title: 'Malam', count: decData.filter((d) => d.type === 'malam').length, desc: '+3 hari awal Jan' },
    { key: 'libur', title: 'Libur (Des)', count: decData.filter((d) => d.type === 'libur').length, suffix: ' Hari', desc: 'Off duty' },
  ];

  const handleUpload = (newRoster) => {
    const keptDecember = decData.filter((item) =>
      newRoster.some((ni) => ni.date === item.date && ni.type === item.type)
    );
    const mergedNonDecember = newRoster.filter(
      (ni) => !decData.some((existing) => existing.date === ni.date && existing.type === ni.type)
    );
    saveRoster([...keptDecember, ...mergedNonDecember]);
  };

  const handleFilter = (key) => setCurrentFilter(key);
  const handleView = (view) => setCurrentView(view);
  const handleOpenModal = (idx) => setModalIdx(idx);
  const handleCloseModal = () => setModalIdx(null);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 p-4 md:p-6 font-sans transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onUpload={handleUpload}
          resetRoster={resetRoster}
          todayItem={todayItem}
          todayKey={today}
        />
        <StatsRow stats={stats} currentFilter={currentFilter} onFilter={handleFilter} />
        <Toolbar
          currentFilter={currentFilter}
          onFilter={handleFilter}
          currentView={currentView}
          onView={handleView}
          totalDays={decData.length}
        />
        {currentView === 'calendar' ? (
          <CalendarView roster={roster} filter={currentFilter} onDayClick={handleOpenModal} todayKey={today} />
        ) : (
          <TableView roster={roster} filter={currentFilter} onRowClick={handleOpenModal} todayKey={today} />
        )}
        <DetailModal
          isOpen={modalIdx !== null}
          onClose={handleCloseModal}
          item={modalIdx !== null ? roster[modalIdx] : null}
        />
      </div>
    </div>
  );
}

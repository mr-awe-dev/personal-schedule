export default function ViewSwitcher({ currentView, onView }) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-gray-100 p-1 gap-0.5">
      <button
        onClick={() => onView('calendar')}
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
          currentView === 'calendar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"></path></svg>
        Kalender
      </button>
      <button
        onClick={() => onView('table')}
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
          currentView === 'table' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M3 12h18M3 18h18"></path></svg>
        Tabel Harian
      </button>
    </div>
  );
}

import UploadZone from './UploadZone.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header({
  theme,
  toggleTheme,
  onUpload,
  resetRoster,
  todayItem,
  todayKey,
  monthLabelText,
}) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/90 backdrop-blur-md p-5 shadow-sm animate-slide-down">
      <UploadZone onUpload={onUpload} resetRoster={resetRoster} />
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
          {monthLabelText} &middot; Roster Personal
        </span>
        <h1 className="text-xl md:text-2xl font-extrabold tracking-tight leading-tight">Jadwal Shift Supriandi</h1>
        <p className="text-sm text-slate-500">Ringkasan jadwal kerja harian lengkap dengan jam operasional & partner shift.</p>
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 rounded-lg border border-gray-100 bg-white/80 px-3 py-2 shadow-sm hover:-translate-y-1 transition-transform">
          <div className="w-10 h-10 rounded-lg grid place-items-center font-extrabold text-lg bg-orange-50 text-orange-700 border border-orange-100">
            {todayItem ? todayItem.date.split(' ')[0].padStart(2, '0') : '--'}
          </div>
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-slate-400 block">
              Hari Ini &middot; {todayItem ? `${todayItem.day}, ${todayItem.date}` : todayKey}
            </span>
            <strong className="text-sm font-bold text-slate-900">
              {todayItem
                ? todayItem.type === 'libur'
                  ? 'Libur'
                  : `${todayItem.label} (${todayItem.time})`
                : 'Tidak ada jadwal'}
            </strong>
          </div>
        </div>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </header>
  );
}

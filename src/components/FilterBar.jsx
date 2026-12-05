export default function FilterBar({ currentFilter, onFilter, total }) {
  const pills = [
    { key: 'all', label: 'Semua' },
    { key: 'office', label: 'Office' },
    { key: 'pagi', label: 'Pagi' },
    { key: 'tengah', label: 'Tengah' },
    { key: 'siang', label: 'Siang' },
    { key: 'malam', label: 'Malam' },
    { key: 'libur', label: 'Libur' },
  ];
  return (
    <div className="flex flex-wrap gap-1 rounded-lg border border-gray-200 bg-gray-100 p-1">
      {pills.map((p) => (
        <button
          key={p.key}
          onClick={() => onFilter(p.key)}
          className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
            currentFilter === p.key
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
          aria-pressed={currentFilter === p.key}
        >
          {p.label} {p.key === 'all' ? '(' + total + ')' : ''}
        </button>
      ))}
    </div>
  );
}

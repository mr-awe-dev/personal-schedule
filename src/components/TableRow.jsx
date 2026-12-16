import WorkStatusBadge from './WorkStatusBadge.jsx';

const SHIFT_CLASS = {
  office: 'bg-office-bg text-office-fg border-office-ring',
  pagi: 'bg-pagi-bg text-pagi-fg border-pagi-ring',
  tengah: 'bg-tengah-bg text-tengah-fg border-tengah-ring',
  siang: 'bg-siang-bg text-siang-fg border-siang-ring',
  malam: 'bg-malam-bg text-malam-fg border-malam-ring',
  libur: 'bg-libur-bg text-libur-fg border-libur-ring',
};

export default function TableRow({ item, onClick, isToday }) {
  const shiftClass = SHIFT_CLASS[item.type] || SHIFT_CLASS.libur;
  return (
    <tr
      onClick={() => onClick(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(item);
        }
      }}
      tabIndex={0}
      role="row"
      className={`cursor-pointer transition-all hover:bg-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isToday ? 'bg-blue-50/50' : ''}`}
    >
      <td className="px-4 py-3 border-b border-gray-100 font-semibold text-sm">
        {item.date} {isToday ? <span className="ml-2 text-[10px] font-bold uppercase bg-blue-600 text-white px-1.5 py-0.5 rounded">Hari Ini</span> : ''}
      </td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">{item.day}</td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">
        <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${shiftClass}`}>
          {item.label}
        </span>
      </td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm font-mono text-slate-500">{item.time}</td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">{item.partner}</td>
      <td className="px-4 py-3 border-b border-gray-100 text-sm">
        <WorkStatusBadge type={item.type} day={item.day} />
      </td>
    </tr>
  );
}

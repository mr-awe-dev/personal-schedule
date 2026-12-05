import { useState, useEffect } from 'react';

const COLORS = {
  all: '#2563eb',
  office: '#1d4ed8',
  pagi: '#047857',
  tengah: '#0f766e',
  siang: '#b45309',
  malam: '#6d28d9',
  libur: '#64748b',
};

function Counter({ target }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const duration = 650;
    let frameId;
    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(ease * target));
      if (progress < 1) frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameId);
  }, [target]);
  return count;
}

export default function StatsRow({ stats, currentFilter, onFilter }) {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3 mb-6">
      {stats.map((s, idx) => (
        <div
          key={s.key}
          className={`animate-fade-up rounded-xl border p-3 shadow-sm cursor-pointer transition-all hover:-translate-y-1 hover:shadow-md ${
            currentFilter === s.key ? 'border-blue-500 shadow-[0_0_0_2px_rgba(37,99,235,0.18)]' : 'border-gray-100 bg-white/80 backdrop-blur-sm'
          }`}
          onClick={() => onFilter(s.key)}
          style={{ animationDelay: `${idx * 45}ms` }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{s.title}</span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[s.key] }} />
          </div>
          <div className="text-2xl font-extrabold tracking-tight tabular-nums leading-tight">
            <Counter target={s.count} /> {s.suffix || ''}
          </div>
          <div className="text-xs text-slate-400 mt-1">{s.desc}</div>
        </div>
      ))}
    </section>
  );
}

import { workStatus } from '../utils/roster.js';

const STATUS_CLASS = {
  WFO: 'bg-wfo-bg text-wfo-fg border-wfo-ring',
  WFH: 'bg-wfh-bg text-wfh-fg border-wfh-ring',
};

export default function WorkStatusBadge({ type, day, className = '' }) {
  const status = workStatus(type, day);
  if (!status) return null;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-1.5 py-0.5 text-[10px] font-extrabold tracking-tighter ${STATUS_CLASS[status]} ${className}`}
      aria-label={`Status kerja ${status}`}
    >
      {status}
    </span>
  );
}

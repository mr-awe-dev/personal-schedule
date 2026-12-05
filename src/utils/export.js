import { parseFullDate } from './date.js';

const CSV_FIELDS = ['date', 'fullDate', 'day', 'shortDay', 'week', 'type', 'label', 'time', 'partner'];

const pad = (value) => String(value).padStart(2, '0');

const escapeCsv = (value) => {
  const text = String(value ?? '');
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

const escapeIcs = (value) =>
  String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');

export function toCsv(roster) {
  const rows = roster.map((item) => CSV_FIELDS.map((field) => escapeCsv(item[field])).join(','));
  return [CSV_FIELDS.join(','), ...rows].join('\n');
}

function icsDates(item) {
  const parsed = parseFullDate(item.fullDate);
  if (!parsed) return null;
  const time = String(item.time).match(/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/);

  if (!time) {
    const start = `${parsed.year}${pad(parsed.month + 1)}${pad(parsed.day)}`;
    const end = new Date(parsed.year, parsed.month, parsed.day + 1);
    const endText = `${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}`;
    return { allDay: true, start, end: endText };
  }

  const start = new Date(parsed.year, parsed.month, parsed.day, Number(time[1]), Number(time[2]));
  let end = new Date(parsed.year, parsed.month, parsed.day, Number(time[3]), Number(time[4]));
  if (end <= start) end = new Date(end.getTime() + 24 * 60 * 60 * 1000);
  const format = (date) =>
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
  return { allDay: false, start: format(start), end: format(end) };
}

export function toIcs(roster, now = new Date()) {
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//jadwal-shift//ID', 'CALSCALE:GREGORIAN'];

  roster.forEach((item, index) => {
    const dates = icsDates(item);
    if (!dates) return;
    const parsed = parseFullDate(item.fullDate);
    const summary = item.type === 'libur' ? 'Libur' : `Shift ${item.label}`;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${parsed.year}${pad(parsed.month + 1)}${pad(parsed.day)}-${index}@jadwal-shift`,
      `DTSTAMP:${stamp}`,
      dates.allDay ? `DTSTART;VALUE=DATE:${dates.start}` : `DTSTART:${dates.start}`,
      dates.allDay ? `DTEND;VALUE=DATE:${dates.end}` : `DTEND:${dates.end}`,
      `SUMMARY:${escapeIcs(summary)}`,
      `DESCRIPTION:${escapeIcs(`${item.day}, ${item.fullDate} - partner: ${item.partner}`)}`,
      'END:VEVENT',
    );
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportRoster(roster, format, stamp) {
  if (format === 'json') {
    downloadFile(`jadwal-${stamp}.json`, JSON.stringify(roster, null, 2), 'application/json');
  } else if (format === 'csv') {
    downloadFile(`jadwal-${stamp}.csv`, toCsv(roster), 'text/csv;charset=utf-8');
  } else if (format === 'ics') {
    downloadFile(`jadwal-${stamp}.ics`, toIcs(roster), 'text/calendar;charset=utf-8');
  }
}

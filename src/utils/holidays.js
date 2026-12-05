import holidayData from '../assets/holidays.json';
import { toIsoDate } from './date.js';

const DAY = 86_400_000;
const pad = (value) => String(value).padStart(2, '0');

const toUtc = (iso) => {
  const [year, month, day] = iso.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
};

const toIso = (ms) => {
  const date = new Date(ms);
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
};

const holidaysByDate = new Map();
for (const holiday of holidayData.holidays ?? []) {
  const list = holidaysByDate.get(holiday.date) ?? [];
  list.push(holiday);
  holidaysByDate.set(holiday.date, list);
}

export function getHolidays(item) {
  const isoDate = toIsoDate(item);
  return isoDate ? (holidaysByDate.get(isoDate) ?? []) : [];
}

export function holidayTypeLabel(holiday) {
  return holiday.isJointHoliday ? 'Cuti Bersama' : 'Libur Nasional';
}

const HOLIDAY_NAMES = {
  "New Year's Day": 'Tahun Baru Masehi',
  'New Year\'s Eve': 'Malam Tahun Baru',
  'Ascension of the Prophet Muhammad (Tentative Date)': 'Isra Mikraj Nabi Muhammad',
  'Chinese New Year Joint Holiday': 'Cuti Bersama Tahun Baru Imlek',
  "Chinese New Year's Day": 'Tahun Baru Imlek',
  "Joint Holiday for Bali's Day of Silence and Hindu New Year (Nyepi)": 'Cuti Bersama Nyepi',
  "Bali's Day of Silence and Hindu New Year (Nyepi)": 'Hari Raya Nyepi',
  'Idul Fitri Joint Holiday': 'Cuti Bersama Idul Fitri',
  'Idul Fitri (Tentative Date)': 'Hari Raya Idul Fitri',
  'Idul Fitri Holiday (Tentative Date)': 'Hari Raya Idul Fitri',
  'Good Friday': 'Wafat Isa Almasih',
  'Easter Sunday': 'Paskah',
  'International Labor Day': 'Hari Buruh Internasional',
  'Ascension Day of Jesus Christ': 'Kenaikan Isa Almasih',
  'Joint Holiday after Ascension Day': 'Cuti Bersama Kenaikan Isa Almasih',
  'Idul Adha (Tentative Date)': 'Hari Raya Idul Adha',
  'Joint Holiday for Idul Adha': 'Cuti Bersama Idul Adha',
  "Waisak Day (Buddha's Anniversary) (Tentative Date)": 'Hari Raya Waisak',
  'Pancasila Day': 'Hari Lahir Pancasila',
  'Muharram / Islamic New Year (Tentative Date)': 'Tahun Baru Islam',
  'Indonesian Independence Day': 'Hari Kemerdekaan Indonesia',
  'Maulid Nabi Muhammad (Tentative Date)': 'Maulid Nabi Muhammad',
  'Christmas Eve Joint Holiday': 'Cuti Bersama Malam Natal',
  'Christmas Day': 'Hari Raya Natal',
};

export function holidayName(holiday) {
  return HOLIDAY_NAMES[holiday.name] ?? holiday.name;
}

export function findLongWeekends(holidays, year) {
  const holidayByDay = new Map();
  for (const holiday of holidays) {
    const ms = toUtc(holiday.date);
    if (new Date(ms).getUTCFullYear() === year) holidayByDay.set(ms, holiday);
  }

  const offDays = new Set(holidayByDay.keys());
  for (let ms = Date.UTC(year, 0, 1); new Date(ms).getUTCFullYear() === year; ms += DAY) {
    const weekday = new Date(ms).getUTCDay();
    if (weekday === 0 || weekday === 6) offDays.add(ms);
  }

  const runs = [];
  let run = [];
  for (const ms of [...offDays].sort((a, b) => a - b)) {
    if (run.length > 0 && ms - run[run.length - 1] !== DAY) {
      runs.push(run);
      run = [];
    }
    run.push(ms);
  }
  if (run.length > 0) runs.push(run);

  return runs
    .filter((days) => days.length >= 3 && days.some((ms) => holidayByDay.has(ms)))
    .map((days) => ({
      start: toIso(days[0]),
      end: toIso(days[days.length - 1]),
      days: days.length,
      holidays: days.filter((ms) => holidayByDay.has(ms)).map((ms) => holidayByDay.get(ms).name),
    }));
}

export function holidayStats(year) {
  const items = (holidayData.holidays ?? []).filter((holiday) => toUtc(holiday.date) >= Date.UTC(year, 0, 1) && toUtc(holiday.date) < Date.UTC(year + 1, 0, 1));
  return {
    year,
    total: items.length,
    publicHolidays: items.filter((holiday) => holiday.type === 'Public Holiday').length,
    nationalHolidays: items.filter((holiday) => holiday.type === 'National Holiday').length,
    jointHolidays: items.filter((holiday) => holiday.isJointHoliday).length,
    longWeekends: findLongWeekends(items, year),
  };
}

export function longWeekendFor(item) {
  const iso = toIsoDate(item);
  if (!iso) return null;
  const stats = holidayStats(Number(iso.slice(0, 4)));
  return stats.longWeekends.find((weekend) => iso >= weekend.start && iso <= weekend.end) ?? null;
}

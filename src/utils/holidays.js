import holidayData from '../assets/holidays.json';
import { toIsoDate } from './date.js';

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

import holidayData from '../assets/holidays.json';

const MONTHS = {
  Januari: 1,
  Februari: 2,
  Maret: 3,
  April: 4,
  Mei: 5,
  Juni: 6,
  Juli: 7,
  Agustus: 8,
  September: 9,
  Oktober: 10,
  November: 11,
  Desember: 12,
};

const holidaysByDate = new Map();
for (const holiday of holidayData.holidays ?? []) {
  const list = holidaysByDate.get(holiday.date) ?? [];
  list.push(holiday);
  holidaysByDate.set(holiday.date, list);
}

export function toIsoDate(item) {
  const match = String(item.fullDate).match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const [, day, monthName, year] = match;
  const month = MONTHS[monthName];
  if (!month) return null;
  return `${year}-${String(month).padStart(2, '0')}-${day.padStart(2, '0')}`;
}

export function getHolidays(item) {
  const isoDate = toIsoDate(item);
  return isoDate ? holidaysByDate.get(isoDate) ?? [] : [];
}

export function holidayTypeLabel(holiday) {
  return holiday.isJointHoliday ? 'Cuti Bersama' : 'Libur Nasional';
}

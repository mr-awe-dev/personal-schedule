const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function todayKey(date = new Date()) {
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

export function isToday(item, key) {
  return item.date === key;
}

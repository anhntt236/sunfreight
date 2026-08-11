const dayjs = require('dayjs');
const isoWeek = require('dayjs/plugin/isoWeek');
dayjs.extend(isoWeek);

// week key format: 'YYYY-Www' e.g. 2026-W33
function weekKeyOf(dateStr) {
  const d = dayjs(dateStr);
  return `${d.isoWeekYear()}-W${String(d.isoWeek()).padStart(2, '0')}`;
}

function weekRange(weekKey) {
  const [yearStr, wStr] = weekKey.split('-W');
  const year = Number(yearStr);
  const week = Number(wStr);
  // Jan 4th is always in ISO week 1; find that week's Monday, then jump `week` weeks forward.
  const week1Monday = dayjs(`${year}-01-04`).startOf('isoWeek');
  const start = week1Monday.add((week - 1) * 7, 'day');
  const end = start.add(6, 'day');
  return { start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD') };
}

function currentWeekKey() {
  return weekKeyOf(dayjs());
}

function monthRange(monthKey) {
  const start = dayjs(`${monthKey}-01`);
  const end = start.endOf('month');
  return { start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD'), daysInMonth: end.date() };
}

function currentMonthKey() {
  return dayjs().format('YYYY-MM');
}

module.exports = { dayjs, weekKeyOf, weekRange, currentWeekKey, monthRange, currentMonthKey };

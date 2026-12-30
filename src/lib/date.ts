/** Small, dependency-free date helpers working on ISO `YYYY-MM-DD` strings. */

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const WEEKDAYS_SHORT = WEEKDAYS.map((d) => d.slice(0, 3));

export { MONTH_NAMES, WEEKDAYS_SHORT };

export const pad2 = (n: number): string => String(n).padStart(2, '0');

export const toISO = (year: number, month0: number, day: number): string =>
  `${year}-${pad2(month0 + 1)}-${pad2(day)}`;

/** Add `days` to an ISO date, returning a new ISO date (UTC-safe). */
export function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + days);
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
}

export const daysInMonth = (year: number, month0: number): number =>
  new Date(year, month0 + 1, 0).getDate();

/** Weekday index of the 1st of a month, Monday = 0 to Sunday = 6. */
export const firstWeekdayMonday = (year: number, month0: number): number =>
  (new Date(year, month0, 1).getDay() + 6) % 7;

/** The weekday of an ISO date, e.g. "Monday". */
export function weekday(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return WEEKDAYS[(new Date(y, m - 1, d).getDay() + 6) % 7];
}

/** An ISO date without its weekday and year, e.g. "1 March". */
export function formatDayMonth(iso: string): string {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTH_NAMES[m - 1]}`;
}

/** An ISO date without its weekday, e.g. "1 March 2027". */
export const formatDayMonthYear = (iso: string): string =>
  `${formatDayMonth(iso)} ${iso.slice(0, 4)}`;

/** An ISO date in full, e.g. "Monday 1 March 2027". */
export const formatLongDate = (iso: string): string => `${weekday(iso)} ${formatDayMonthYear(iso)}`;

/** The dates of days in a row, e.g. "1 to 3 March" or "22 and 23 March". */
export function formatRun(isos: string[]): string {
  const first = isos[0];
  const last = isos[isos.length - 1];
  if (first === last) return formatDayMonth(first);
  const sameMonth = first.slice(0, 7) === last.slice(0, 7);
  const start = sameMonth ? String(Number(first.slice(8))) : formatDayMonth(first);
  return `${start} ${isos.length === 2 ? 'and' : 'to'} ${formatDayMonth(last)}`;
}

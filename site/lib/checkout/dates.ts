// The preferred day of the checkout (mockup: bestellen-a-js, the calendar). The window starts next Monday and runs eight
// weeks; Sundays and the Dutch public holidays are closed; Saturdays are for pick-up only (form.ts decides that).
// Pure functions, local time at noon so a daylight-saving change never moves a day. A day is written "YYYY-MM-DD".

/** eight weeks from next Monday: the last day is the Sunday of the eighth week */
export const WINDOW_DAYS = 56;

const noon = (y: number, m: number, d: number) => new Date(y, m, d, 12);

export const addDays = (a: Date, n: number) => noon(a.getFullYear(), a.getMonth(), a.getDate() + n);

const two = (n: number) => String(n).padStart(2, '0');
export const isoDay = (a: Date) => `${a.getFullYear()}-${two(a.getMonth() + 1)}-${two(a.getDate())}`;

/** null for anything that is not a real day */
export function parseDay(iso: string): Date | null {
  const x = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!x) return null;
  const a = noon(Number(x[1]), Number(x[2]) - 1, Number(x[3]));
  return isoDay(a) === iso ? a : null;
}

/** Easter Sunday (the Gregorian computus) */
export function easter(y: number): Date {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return noon(y, month - 1, day);
}

/**
 * The days the nursery does not deliver (owner, 3 Dec): New Year, Good Friday, Easter Monday, King's Day (26 April when
 * the 27th is a Sunday), Liberation Day (every year), Ascension, Whit Monday and both Christmas days. Easter and Whit
 * Sunday are Sundays and closed anyway.
 */
export function isHoliday(a: Date): boolean {
  const y = a.getFullYear();
  const md = (a.getMonth() + 1) * 100 + a.getDate();
  const kingsDay = noon(y, 3, 27).getDay() === 0 ? 426 : 427;
  if (md === 101 || md === kingsDay || md === 505 || md === 1225 || md === 1226) return true;
  // whole days from Easter; rounding absorbs the hour of a daylight-saving change
  const fromEaster = Math.round((a.getTime() - easter(y).getTime()) / 864e5);
  return fromEaster === -2 || fromEaster === 1 || fromEaster === 39 || fromEaster === 50;
}

/** next Monday (on a Monday: a week later) and the last day of the eight weeks */
export function calendarWindow(today: Date): { start: Date; end: Date } {
  const t = noon(today.getFullYear(), today.getMonth(), today.getDate());
  const start = addDays(t, (8 - t.getDay()) % 7 || 7);
  return { start, end: addDays(start, WINDOW_DAYS - 1) };
}

/** a day that can be asked for (a Saturday only for pick-up, see isSaturday) */
export function isOpenDay(iso: string, today: Date): boolean {
  const a = parseDay(iso);
  if (!a) return false;
  const { start, end } = calendarWindow(today);
  return a >= start && a <= end && a.getDay() !== 0 && !isHoliday(a);
}

export const isSaturday = (iso: string) => parseDay(iso)?.getDay() === 6;

export type CalendarDay = {
  iso: string;
  day: number;
  /** 0 Sunday … 6 Saturday */
  weekday: number;
  /** inside the eight weeks, not a Sunday, not a holiday */
  open: boolean;
  /** weekend or holiday: fainter than a day that is only outside the window */
  off: boolean;
};
export type CalendarMonth = {
  year: number;
  /** 0–11 */
  month: number;
  /** empty cells before the 1st in a week that starts on Monday */
  lead: number;
  days: CalendarDay[];
};

/** the months the window touches, each whole */
export function calendarMonths(today: Date): CalendarMonth[] {
  const { start, end } = calendarWindow(today);
  const months: CalendarMonth[] = [];
  for (let i = 0; ; i++) {
    const first = noon(start.getFullYear(), start.getMonth() + i, 1);
    if (first > end) return months;
    const year = first.getFullYear();
    const month = first.getMonth();
    const count = noon(year, month + 1, 0).getDate();
    const days = Array.from({ length: count }, (_, k) => {
      const a = noon(year, month, k + 1);
      const weekday = a.getDay();
      const closed = weekday === 0 || isHoliday(a);
      return { iso: isoDay(a), day: k + 1, weekday, open: a >= start && a <= end && !closed, off: closed || weekday === 6 };
    });
    months.push({ year, month, lead: (first.getDay() + 6) % 7, days });
  }
}

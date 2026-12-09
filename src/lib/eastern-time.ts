/**
 * Date helpers that use the church's local time (Eastern), whatever time zone
 * the visitor or the build server is in. Used both at build time and in the browser.
 */
const TIME_ZONE = 'America/New_York';

/** Today's year, month (1–12) and day in Eastern time. */
export function easternDate(now: Date = new Date()): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get('year'), month: get('month'), day: get('day') };
}

/** Current year in Eastern time. */
export function easternYear(now: Date = new Date()): number {
  return easternDate(now).year;
}

/**
 * Whole years since `start` ("YYYY-MM-DD"), counted in Eastern time.
 * The count goes up on each anniversary of the start date.
 */
export function yearsSince(start: string, now: Date = new Date()): number {
  const [startYear, startMonth, startDay] = start.split('-').map(Number);
  const today = easternDate(now);
  const beforeAnniversary = today.month < startMonth || (today.month === startMonth && today.day < startDay);
  return today.year - startYear - (beforeAnniversary ? 1 : 0);
}

/** Keeps date-based text current in the browser, so it changes without a new deploy. */
export function refreshDates(): void {
  document.querySelectorAll<HTMLElement>('[data-eastern-year]').forEach((el) => {
    el.textContent = String(easternYear());
  });
  document.querySelectorAll<HTMLElement>('[data-years-since]').forEach((el) => {
    const years = yearsSince(el.dataset.yearsSince!);
    el.textContent = `${years} ${years === 1 ? 'year' : 'years'}`;
  });
}

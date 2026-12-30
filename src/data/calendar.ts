import { days } from './days';
import { COURSE } from './course';

export interface CourseEvent {
  uid: string;
  title: string;
  /** ISO date of the day; every event is one whole day. */
  date: string;
  dayId: string;
  dayNumber: number;
  note: string;
}

/** One event per day, in order. */
export const allEvents: CourseEvent[] = days
  .map((d) => ({
    uid: `${d.id}@${COURSE.id}`,
    title: `${COURSE.short}, day ${d.number}: ${d.title}`,
    date: d.dateISO,
    dayId: d.id,
    dayNumber: d.number,
    note: d.theme,
  }))
  .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

/** Months with a day in them (year, 0-based month), in order. */
export const calendarMonths: { year: number; month0: number }[] = [
  ...new Set(allEvents.map((e) => e.date.slice(0, 7))),
].map((ym) => ({ year: Number(ym.slice(0, 4)), month0: Number(ym.slice(5, 7)) - 1 }));

/** The event of an ISO date, if the course meets that day. */
export const eventOn = (iso: string): CourseEvent | undefined =>
  allEvents.find((e) => e.date === iso);

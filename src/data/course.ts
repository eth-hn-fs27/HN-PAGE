import type { Resource } from '../types';

/**
 * What holds for the whole course, in one place. A new iteration edits this
 * file, src/data/days.ts, and the title and the description in index.html.
 *
 * Name, dates, place and language: the course page of ETH Zurich Campus Heilbronn,
 * read on 27 December 2026.
 */
export const COURSE = {
  /** Short and unique: part of the ids of the calendar's events and of the browser's storage keys. */
  id: 'hn-fs27',
  /** Name of the calendar export, and the start of the titles of its events. */
  short: 'Foundations of AI',
  name: 'Foundations of AI and Statistical Learning',
  campus: 'ETH Zurich Campus Heilbronn',
  address: 'Edisonstraße 15, 74076 Heilbronn',
  semester: 'spring 2027',
  hours: '09:00 to 17:00',
  language: 'English',
  /** The GitHub organisation of this iteration's repositories. */
  org: 'eth-hn-fs27',
} as const;

/** The two blocks of days. A day names its block by the number. */
export const BLOCKS: { number: number; title: string }[] = [
  { number: 1, title: 'Foundations and validation' },
  { number: 2, title: 'Foundation models and agents' },
];

/**
 * Buttons under the title of the home page, for what concerns the whole course.
 * Empty until there is something.
 */
export const homeLinks: Resource[] = [];

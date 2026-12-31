export type SessionType =
  | 'lecture'
  | 'exercise'
  | 'lab'
  | 'quiz'
  | 'break'
  | 'project'
  | 'tba';

export interface Session {
  /** Its start, e.g. '09:00'. */
  time: string;
  /** Empty for a coding hour that has no topic yet: its row says "CX". */
  title: string;
  type: SessionType;
  /** Optional single link for this session, e.g. one notebook opened in Colab. */
  url?: string;
  /** Optional multiple labelled links, e.g. slides plus a handout. */
  links?: Resource[];
}

export interface Resource {
  label: string;
  url: string;
  /**
   * Optional sub-section heading on the day's Materials list, e.g. "Lecture
   * slides" or "Visualizations". Resources sharing a group are rendered together
   * under that heading, groups appear in first-seen order. Resources without a
   * group render as a single flat list.
   */
  group?: string;
  /**
   * Optional one or two sentences on what the material is, shown when a
   * schedule row is opened with its "Details" button.
   */
  description?: string;
}

/**
 * One coding notebook of a day. An EXERCISE has gaps to fill in and gets a level
 * and a rank: the page of the day lists the exercises easiest first, split into
 * easy and hard, and sorts them the same way on their schedule row. A DEMO is a
 * complete notebook with nothing to fill in, and gets no rank.
 *
 * Solutions are never listed here: the course site links exercises only.
 */
export interface CodingExercise {
  /** `time` of the schedule row it belongs to, e.g. '10:30'. */
  time: string;
  title: string;
  /** One line: what the participant does. Empty while it is SOON. */
  summary: string;
  /** Where it opens, or SOON while it is not uploaded. */
  url: string;
  /** A complete notebook with nothing to fill in, shown in the colour of the examples. */
  demo?: boolean;
  /** How hard the exercise is: the day's list splits easy from hard. */
  level?: 'easy' | 'hard';
  /** Its place in the day's easiest-first order, 1 being the easiest. */
  rank?: number;
  /**
   * What to open beside it when stuck: a worked example notebook (shown in the
   * colour of the examples) or a visualization (in the colour of the
   * visualizations).
   */
  reference?: Resource;
}

export interface CourseDay {
  /** Stable slug used in the URL, e.g. "d1". */
  id: string;
  number: number;
  /** The number of its block, see BLOCKS in src/data/course.ts. */
  block: number;
  title: string;
  /** Its topics, one line. */
  theme: string;
  /** Every date on the site follows from it. */
  dateISO: string;
  /** Optional short description of the day. */
  summary?: string;
  /** Empty while the agenda is not out. */
  agenda: Session[];
  resources: Resource[];
  /**
   * The day's coding notebooks; see CodingExercise. An empty list gives the links of
   * the schedule their colours and the rows their "Details" buttons.
   */
  exercises?: CodingExercise[];
}

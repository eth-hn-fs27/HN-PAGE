import { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { days, getDay } from '../data/days';
import { COURSE } from '../data/course';
import { ScheduleTable, exercisesOfRow, rowHasDetails } from '../components/ScheduleTable';
import { ExerciseList } from '../components/ExerciseList';
import { KindLegend } from '../components/Chips';
import { isSoon, useDoneExercises } from '../lib/exercises';
import type { CourseDay, Resource } from '../types';
import { downloadKind } from '../lib/links';
import { formatDayMonthYear, formatLongDate, weekday } from '../lib/date';

const ARROWS = { pdf: 'PDF ↓', notebook: 'Notebook ↓', archive: 'ZIP ↓' };

function ResourceLink({ resource }: { resource: Resource }) {
  if (isSoon(resource.url)) {
    return (
      <li>
        <span className="reslink reslink--placeholder">
          {resource.label}
          <span className="reslink__arrow">Soon</span>
        </span>
      </li>
    );
  }
  const kind = downloadKind(resource.url);
  return (
    <li>
      <a
        className="reslink"
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        {...(kind ? { download: '' } : {})}
      >
        {resource.label}
        <span className="reslink__arrow">{kind ? ARROWS[kind] : '↗'}</span>
      </a>
    </li>
  );
}

/** The start times of the rows that have details to open. */
function rowsWithDetails(day: CourseDay): string[] {
  const exercises = day.exercises;
  if (exercises === undefined) return [];
  return day.agenda.filter((s) => rowHasDetails(s, exercisesOfRow(s, exercises))).map((s) => s.time);
}

/**
 * The rows open on arrival: none, unless the address asks for them, as
 * #/day/d1?details=all for every row or ?details=09:00 for one.
 */
function initialOpen(day: CourseDay | undefined, search: string): Set<string> {
  const asked = new URLSearchParams(search).get('details');
  if (!asked || !day) return new Set();
  return new Set(asked === 'all' ? rowsWithDetails(day) : [asked]);
}

export function DayPage() {
  const { id } = useParams();
  const day = id ? getDay(id) : undefined;
  const [done, toggleDone] = useDoneExercises(day?.id ?? '');
  const { search } = useLocation();
  const [openRows, setOpenRows] = useState<Set<string>>(() => initialOpen(day, search));

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenRows(initialOpen(day, search));
  }, [day, search]);

  if (!day) {
    return (
      <section className="section">
        <div className="container">
          <p>Day not found.</p>
          <Link to="/">← Back to all days</Link>
        </div>
      </section>
    );
  }

  const index = days.findIndex((d) => d.id === day.id);
  const prev = index > 0 ? days[index - 1] : undefined;
  const next = index < days.length - 1 ? days[index + 1] : undefined;

  const exercises = day.exercises;
  const rows = rowsWithDetails(day);
  const allOpen = rows.length > 0 && rows.every((r) => openRows.has(r));
  const toggleRow = (time: string) =>
    setOpenRows((now) => {
      const open = new Set(now);
      if (open.has(time)) open.delete(time);
      else open.add(time);
      return open;
    });

  // Resources by their optional `group`, in first-seen order.
  const groups: { name?: string; items: Resource[] }[] = [];
  for (const r of day.resources) {
    let g = groups.find((x) => x.name === r.group);
    if (!g) {
      g = { name: r.group, items: [] };
      groups.push(g);
    }
    g.items.push(r);
  }

  return (
    <article className="section">
      <div className="container">
        <nav className="crumbs">
          <Link to="/">All days</Link> &nbsp;/&nbsp; Day {day.number}
        </nav>

        <header className={`ddetail-head${day.summary ? '' : ' ddetail-head--bare'}`}>
          <div className="ddetail-head__eyebrow">
            <span className="ddetail-head__num">
              Block {day.block}, day {day.number}
            </span>
          </div>
          <h1>{day.title}</h1>
          <p className="ddetail-head__theme">{day.theme}</p>
          <dl className="ddetail-meta">
            <div>
              <dt>Date</dt>
              <dd>{formatLongDate(day.dateISO)}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{COURSE.hours}</dd>
            </div>
            <div>
              <dt>Place</dt>
              <dd>
                {COURSE.campus}, {COURSE.address}
              </dd>
            </div>
          </dl>
          {day.summary && <p className="ddetail-head__summary">{day.summary}</p>}
        </header>

        {day.agenda.length > 0 ? (
          <div className="agenda-day">
            {exercises && (
              <div className="days__tools">
                <KindLegend />
                {rows.length > 0 && (
                  <button
                    type="button"
                    className="days__toggle"
                    onClick={() => setOpenRows(allOpen ? new Set() : new Set(rows))}
                  >
                    {allOpen ? 'Hide all details' : 'Show all details'}
                  </button>
                )}
              </div>
            )}
            <ScheduleTable
              day={weekday(day.dateISO)}
              date={formatDayMonthYear(day.dateISO)}
              sessions={day.agenda}
              exercises={exercises}
              done={done}
              onToggleDone={toggleDone}
              openRows={openRows}
              onToggleRow={toggleRow}
            />
          </div>
        ) : (
          <p className="agenda-open">The agenda of this day is not out yet.</p>
        )}

        {exercises && exercises.length > 0 && (
          <ExerciseList exercises={exercises} done={done} onToggle={toggleDone} />
        )}

        {day.resources.length > 0 && (
          <section className="resources">
            <h2>Materials</h2>
            {groups.map((g) => (
              <div className="resgroup" key={g.name ?? ''}>
                {g.name && <h3 className="resgroup__title">{g.name}</h3>}
                <ul className="reslist">
                  {g.items.map((r) => (
                    <ResourceLink key={r.label} resource={r} />
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        <nav className="dnav">
          {prev ? (
            <Link to={`/day/${prev.id}`}>
              <span className="dnav__label">Previous</span>
              Day {prev.number}: {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/day/${next.id}`} className="dnav__next">
              <span className="dnav__label">Next</span>
              Day {next.number}: {next.title}
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

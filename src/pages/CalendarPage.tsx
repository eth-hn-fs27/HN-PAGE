import { Link } from 'react-router-dom';
import { allEvents, calendarMonths, eventOn } from '../data/calendar';
import { getDay } from '../data/days';
import { SchedulePeek } from '../components/SchedulePeek';
import { downloadICS, googleCalendarUrl } from '../lib/ics';
import { COURSE } from '../data/course';
import {
  MONTH_NAMES,
  WEEKDAYS_SHORT,
  daysInMonth,
  firstWeekdayMonday,
  formatLongDate,
  toISO,
} from '../lib/date';

function MonthGrid({ year, month0 }: { year: number; month0: number }) {
  const total = daysInMonth(year, month0);
  const lead = firstWeekdayMonday(year, month0);
  const cells: (number | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];

  return (
    <div className="month">
      <h3 className="month__title">
        {MONTH_NAMES[month0]} <span>{year}</span>
      </h3>
      <div className="cal-table">
        <div className="cal-grid cal-grid--head">
          {WEEKDAYS_SHORT.map((d) => (
            <div key={d} className="cal-weekday">
              {d}
            </div>
          ))}
        </div>
        <div className="cal-grid">
          {cells.map((n, i) => {
            if (n === null) return <div key={`b${i}`} className="cal-cell cal-cell--blank" />;
            const event = eventOn(toISO(year, month0, n));
            const day = event && getDay(event.dayId);
            return (
              <div key={n} className={`cal-cell${day ? ' cal-cell--course' : ''}`}>
                <span className="cal-cell__day">{n}</span>
                {day && (
                  <>
                    <Link to={`/day/${day.id}`} className="cal-ev">
                      Day {day.number}
                    </Link>
                    <SchedulePeek day={day} />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CalendarPage() {
  return (
    <article className="section">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">
            {COURSE.campus}, {COURSE.semester}
          </p>
          <h2 style={{ fontSize: '1.9rem' }}>Course calendar</h2>
          <p>All five days, {COURSE.hours}.</p>
        </div>

        {/* Export panel */}
        <div className="export">
          <div className="export__main">
            <button className="btn" onClick={() => downloadICS(allEvents)}>
              Download calendar (.ics)
            </button>
            <p className="export__hint">
              Opens directly in <strong>Apple Calendar</strong> and <strong>Outlook</strong>. For{' '}
              <strong>Google Calendar</strong>, use Settings → Import, or add a single day with the
              “Google” links below.
            </p>
          </div>
        </div>

        {/* Month grids */}
        <div className="cal-months">
          {calendarMonths.map((m) => (
            <MonthGrid key={`${m.year}-${m.month0}`} year={m.year} month0={m.month0} />
          ))}
        </div>

        {/* Chronological event list */}
        <section className="agenda">
          <h3>All dates</h3>
          <ul className="agenda__list">
            {allEvents.map((e) => (
              <li key={e.uid} className="agenda__item">
                <span className="agenda__date">{formatLongDate(e.date)}</span>
                <div className="agenda__what">
                  <Link to={`/day/${e.dayId}`}>
                    Day {e.dayNumber}: {getDay(e.dayId)?.title}
                  </Link>
                </div>
                <a
                  className="agenda__google"
                  href={googleCalendarUrl(e)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  + Google
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

import { Link } from 'react-router-dom';
import { days } from '../data/days';
import { formatDayMonth, weekday } from '../lib/date';

/** Compact chronological strip of all days. */
export function CalendarStrip() {
  return (
    <div className="calstrip">
      {days.map((d) => (
        <Link key={d.id} to={`/day/${d.id}`} className="calstrip__cell">
          <div className="calstrip__num">Day {d.number}</div>
          <div className="calstrip__date">
            {weekday(d.dateISO).slice(0, 3)} {formatDayMonth(d.dateISO)}
          </div>
          <div className="calstrip__title">{d.title}</div>
        </Link>
      ))}
    </div>
  );
}

import { Link } from 'react-router-dom';
import type { CourseDay } from '../types';
import { formatDayMonth, weekday } from '../lib/date';
import { SchedulePeek } from './SchedulePeek';

export function DayCard({ day }: { day: CourseDay }) {
  return (
    <Link to={`/day/${day.id}`} className="dcard">
      <div className="dcard__top">
        <span className="dcard__num">Day {day.number}</span>
        <span className="dcard__date">
          {weekday(day.dateISO)} {formatDayMonth(day.dateISO)}
        </span>
      </div>
      <h3 className="dcard__title">{day.title}</h3>
      <p className="dcard__theme">{day.theme}</p>
      <span className="dcard__cta">{day.agenda.length > 0 ? 'View agenda' : 'View day'}</span>

      <SchedulePeek day={day} />
    </Link>
  );
}

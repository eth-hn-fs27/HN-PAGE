import type { CourseDay } from '../types';

/**
 * Small floating agenda shown when hovering a day: its headline sessions only, so
 * it stays compact, and nothing while the agenda is not out.
 */
export function SchedulePeek({ day }: { day: CourseDay }) {
  const items = day.agenda.filter((s) => ['lecture', 'project'].includes(s.type));
  if (items.length === 0) return null;
  return (
    <div className="dpeek" role="tooltip">
      <div className="dpeek__head">Agenda at a glance</div>
      {items.map((s, i) => (
        <div className="dpeek__row" key={i}>
          <span className="dpeek__time">{s.time}</span>
          <span className="dpeek__title">{s.title}</span>
        </div>
      ))}
    </div>
  );
}

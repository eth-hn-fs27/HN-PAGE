import { Link } from 'react-router-dom';
import { daysOfBlock } from '../data/days';
import { BLOCKS, COURSE, homeLinks } from '../data/course';
import { DayCard } from '../components/DayCard';
import { CalendarStrip } from '../components/CalendarStrip';
import { downloadKind } from '../lib/links';
import { formatRun } from '../lib/date';

/** The dates of a block, e.g. "1 to 3 March". */
const datesOf = (block: number): string => formatRun(daysOfBlock(block).map((d) => d.dateISO));

const YEAR = daysOfBlock(1)[0].dateISO.slice(0, 4);

const facts: [string, string][] = [
  ...BLOCKS.map((b): [string, string] => [`Block ${b.number}`, `${datesOf(b.number)} ${YEAR}`]),
  ['Hours', COURSE.hours],
  ['Place', `${COURSE.campus}, ${COURSE.address}`],
  ['Language', COURSE.language],
];

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <p className="eyebrow">
              {COURSE.campus}, {COURSE.semester}
            </p>
            <h1>{COURSE.name}</h1>
            <div className="hero__rule" />
            <p className="hero__lead">
              Five days of lectures and coding exercises in two blocks: programming, how models learn
              and how they are validated, then foundation models and agents.
            </p>
            <dl className="hero__meta">
              {facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {homeLinks.length > 0 && (
              <div className="hero__cta">
                {homeLinks.map((l) => (
                  <a
                    key={l.url}
                    className="btn btn--ghost"
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...(downloadKind(l.url) ? { download: '' } : {})}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {BLOCKS.map((b) => (
        <section className="section" key={b.number}>
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">
                Block {b.number}, {datesOf(b.number)}
              </p>
              <h2>{b.title}</h2>
            </div>
            <div className="card-grid">
              {daysOfBlock(b.number).map((d) => (
                <DayCard key={d.id} day={d} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Course calendar</h2>
          </div>
          <CalendarStrip />
          <div className="section__cta">
            <Link to="/calendar" className="btn">
              Open full calendar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

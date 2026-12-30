import { COURSE } from '../data/course';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <span>{COURSE.name}</span>
        <span>
          {COURSE.campus}, {COURSE.semester}
        </span>
      </div>
    </footer>
  );
}

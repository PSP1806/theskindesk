import { LABEL, day } from '@/lib/content';
import { Reveal, Lift } from './Motion';

export function GuideCard({ guide: g, number, i = 0 }) {
  return (
    <Reveal i={i} className="h-full">
      <Lift href={`/guides/${g.slug}.html`} className={`guide h-full g-${g.series}`}>
        <span className="label">Desk guide {String(number).padStart(2, '0')} · {LABEL[g.series]}</span>
        <h3>{g.title}</h3><p>{g.desc}</p><span className="more">Read the guide →</span>
      </Lift>
    </Reveal>
  );
}

export const When = ({ post: p }) => (
  <>{p.issue && `Issue ${p.issue}`}{p.issue && p.date && ' · '}{p.date && <time dateTime={p.date}>{day(p.date)}</time>}</>
);

export const Posts = ({ items }) => items.map(p => (
  <article key={p.slug}>
    <p className="when"><When post={p} /></p>
    <div>
      <h3><a href={`/blog/${p.slug}.html`}>{p.title}</a></h3>
      <p>{p.desc}</p>
      <a className="more" href={`/blog/${p.slug}.html`} aria-label={`Read the blog: ${p.title}`}>Read the blog →</a>
    </div>
  </article>
));

export const Sources = ({ items }) => (
  <><h2>Sources</h2><ul className="srcs">{items.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ul></>
);

export const Html = ({ children }) => <div dangerouslySetInnerHTML={{ __html: children }} />;

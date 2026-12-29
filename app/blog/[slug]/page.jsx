import { LABEL, blogs, briefs, day, meta, minutes, questions } from '@/lib/content';
import { Html, Posts, Sources, When } from '@/components/Cards';

export const dynamicParams = false;
export const generateStaticParams = () => blogs.map(({ slug }) => ({ slug }));
const find = async params => { const { slug } = await params; return blogs.find(b => b.slug === slug); };

export async function generateMetadata({ params }) {
  const p = await find(params);
  return meta(p.title, p.desc, `blog/${p.slug}.html`);
}

export default async function Blog({ params }) {
  const p = await find(params);
  const same = p.issue ? briefs : questions, at = same.indexOf(p); // the next three of the same kind, then anything else
  const others = [...same.slice(at + 1), ...same.slice(0, at), ...blogs.filter(b => !same.includes(b))].slice(0, 3);
  return (
    <main id="main" className="page">
      <section className={`page-head g-${p.series}`}><div className="wrap narrow">
        <a className="back" href="/blog/">← All blogs</a>
        <p className="label">{p.label || `Blog · ${LABEL[p.series]}`}</p>
        <h1 className={p.title.length > 60 ? 'long' : undefined}>{p.title}</h1>
        <p className="lede">{p.desc}</p>
        <p className="by">The Skin Desk · <When post={p} />{(p.issue || p.date) && ' · '}{p.updated && `Last updated ${day(p.updated)} · `}{minutes(p)} min read · Not reviewed by a doctor</p>
      </div></section>
      <article className="wrap narrow text">
        {p.short && <div className="short"><p className="label">The short answer</p><p>{p.short}</p></div>}
        <Html>{p.body}</Html>
        {p.sources && <Sources items={p.sources} />}
        <p className="note">Sources checked {p.checked}. General information only. No doctor has reviewed this blog, and it cannot tell you what you have. Please see a doctor about your own skin.</p>
      </article>
      <section className="blog-band"><div className="wrap"><p className="label">More from the blog</p><div className="news"><Posts items={others} /></div></div></section>
    </main>
  );
}

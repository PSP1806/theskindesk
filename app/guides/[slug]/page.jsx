import { LABEL, checked, guides, meta } from '@/lib/content';
import { GuideCard, Html, Sources } from '@/components/Cards';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
const find = async params => { const { slug } = await params; return guides.findIndex(g => g.slug === slug); };

export async function generateMetadata({ params }) {
  const g = guides[await find(params)];
  return meta(g.title, g.desc, `guides/${g.slug}.html`);
}

export default async function Guide({ params }) {
  const i = await find(params), g = guides[i];
  return (
    <main id="main" className="page">
      <section className={`page-head g-${g.series}`}><div className="wrap narrow">
        <a className="back" href="/#guides">← All guides</a>
        <p className="label">Desk guide {String(i + 1).padStart(2, '0')} · {LABEL[g.series]}</p>
        <h1>{g.title}</h1><p className="lede">{g.desc}</p>
      </div></section>
      <article className="wrap narrow text">
        <Html>{g.body}</Html>
        <Sources items={g.sources} />
        <p className="note">Sources checked {checked}. General information only, not reviewed by a doctor.</p>
      </article>
      <section className="guides-band readnext"><div className="wrap"><p className="label">Read next</p>
        <div className="guides">{[1, 2, 3].map(n => { const k = (i + n) % guides.length; return <GuideCard key={k} guide={guides[k]} number={k + 1} i={n - 1} />; })}</div>
      </div></section>
    </main>
  );
}

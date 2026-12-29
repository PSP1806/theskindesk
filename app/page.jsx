import tools from '@/content/tools.json';
import { briefs, guides, meta, minutes, news, questions } from '@/lib/content';
import { GuideCard, Posts, When } from '@/components/Cards';
import { Lift, Orbs, Reveal } from '@/components/Motion';
import Search from '@/components/Search';
import Library from '@/components/Library';
import Compare from '@/components/Compare';
import Analyser from '@/components/Analyser';
import Checker from '@/components/Checker';

export const metadata = meta('The Skin Desk | Evidence-based skin, hair and formulation intelligence',
  'The Skin Desk is an independent skincare publication. Skin news, ingredient files, myth checks and honest product reviews, without the marketing noise.', '', 'website');

const GROUPS = ['Skin', 'Hair', 'Actives', 'Sun', 'Cosmetics'];
const group = p => { const first = p.category.split(' ')[0]; return GROUPS.includes(first) ? first : 'Skin'; };
const index = [
  ...guides.map(g => ({ title: g.title, more: g.desc, kind: 'Guide', url: `/guides/${g.slug}.html` })),
  ...briefs.map(p => ({ title: p.title, more: `${p.desc} ${p.category}`, kind: `Issue ${p.issue}`, url: `/blog/${p.slug}.html` })),
  ...questions.map(p => ({ title: p.title, more: p.desc, kind: 'Blog', url: `/blog/${p.slug}.html` })),
];
const top = briefs[0]; // the newest weekly brief is the one card at the top

export default function Home() {
  return (
    <main id="main">
      <section className="relative bg-linear-to-b from-alabaster to-[#F4EDDF] pt-13 pb-20 lg:pt-22 lg:pb-30">
        <Orbs />
        <div className="wrap relative grid items-center gap-11 *:min-w-0 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="relative z-2">
            <p className="label">The Skin Desk</p>
            <h1 className="text-[clamp(33px,4.1vw,56px)]">Evidence-based skin, hair and formulation intelligence for Indian realities.</h1>
            <Search index={index} />
          </div>
          <Reveal i={1}>
            <Lift className="brief" href={`/blog/${top.slug}.html`}>
              <span className="label">The Weekly Desk Brief · <When post={top} /></span>
              <span className="thesis">{top.title}</span>
              <span className="deck">{top.desc}</span>
              <span className="badges"><span>{minutes(top)} min read</span><span>{top.refs} linked sources</span><span>{top.focus}</span></span>
              <span className="btn">Read the brief →</span>
            </Lift>
          </Reveal>
        </div>
      </section>

      <Library briefs={briefs.map(p => ({ slug: p.slug, issue: p.issue, title: p.title, desc: p.desc, group: group(p) }))} />
      <Compare trials={tools.trials} />
      <Analyser ingredients={tools.ingredients} />
      <Checker ingredients={tools.ingredients.map(({ key, name }) => ({ key, name }))} rules={{ pairs: tools.pairs, withAny: tools.withAny, same: tools.same, none: tools.none }} />

      <section className="guides-band" id="guides">
        <div className="wrap">
          <Reveal><p className="label">Desk guides</p><h2>Plain guides to everyday skin.</h2>
            <p className="intro">Each guide names its sources at the end. Short, clear, and written to help you decide when to see a doctor.</p></Reveal>
          <div className="guides">{guides.map((g, i) => <GuideCard key={g.slug} guide={g} number={i + 1} i={i % 4} />)}</div>
        </div>
      </section>

      <section className="blog-band" id="blog">
        <div className="wrap">
          <Reveal><p className="label">Blog</p><h2>Questions people ask at home.</h2></Reveal>
          <div className="news"><Posts items={questions.slice(0, 3)} /></div>
          <p className="all"><a className="link" href="/blog/">All blogs</a></p>
        </div>
      </section>

      <section className="news-band" id="news">
        <div className="wrap">
          <Reveal><p className="label">Skin news</p><h2>In the news.</h2></Reveal>
          <div className="news">
            {news.map(n => (
              <article key={n.title}><time dateTime={n.date}>{n.when}</time><div><h3>{n.title}</h3><p>{n.body}</p>
                <p className="src">Source: {n.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noopener">{s.name}</a></span>)}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="pack">
        <div className="wrap pack-grid">
          <Reveal><p className="label">Read the label</p><h2>Before you buy a cream, turn the pack <em>over.</em></h2>
            <p className="intro">India’s drug regulator tells buyers to check for these. If any are missing, leave the cream on the shelf.</p>
            <a className="btn" href="/guides/whitening-creams.html">What may be in a whitening cream</a></Reveal>
          <ul className="checks big-checks">
            <li>Manufacturer’s name and address</li><li>Manufacturing licence number</li><li>Batch number</li><li>Manufacturing and expiry dates</li><li>Import registration number, if made abroad</li>
          </ul>
        </div>
      </section>
<section className="hero manifesto">
  <div className="wrap hero-grid">
    <div>
      <p className="label">The manifesto</p>
      <h2>Skincare has a <em>marketing</em> problem.</h2>
      <p className="lede">Too many claims.<br />Too much noise.<br />Not enough clarity.</p>
      <p className="body">The Skin Desk is an independent skincare publication. We cover the science, the news, the ingredients and the trends, and we explain them in plain words. No products of our own to sell.</p>
      <div className="cta"><a className="btn" href="/standards.html">Read our standards</a></div>
    </div>
    <figure className="hero-card" aria-label="Example: Ingredient File 01, Niacinamide">
      <div className="card ivory">
        <p className="label">Ingredient file 01</p>
        <p className="big">Niacin&shy;amide.</p>
        <dl>
          <div><dt><span className="mark ok" aria-hidden="true">✓</span> What it does</dt><dd>Helps improve uneven skin tone.</dd></div>
          <div><dt><span className="mark" aria-hidden="true">○</span> What it doesn’t do (myth)</dt><dd>It does not shrink your pores.</dd></div>
          <div><dt><span className="mark no" aria-hidden="true">✕</span> What it doesn’t do</dt><dd>It does not replace sunscreen.</dd></div>
        </dl>
        <p className="sig"><b>THE SKIN DESK</b><span>/your daily dose of skin intelligence.</span></p>
      </div>
    </figure>
  </div>
</section>

<section className="series" id="series">
  <div className="wrap">
    <p className="label">The series</p>
    <h2>Four series. One colour each.</h2>
    <p className="intro">Every post belongs to one series, and every series has its own colour. After a while you know what you are reading before you read it.</p>
    <div className="grid4">
      <article className="s s-news"><i className="chip" aria-hidden="true"></i>
        <p className="label">Series 01</p>
        <h3>Skin News</h3>
        <p>What is changing in skincare: rules, ingredient bans, studies and the moves brands make.</p>
        <p className="hex">#C8DEF6 · Soft powder blue</p>
      </article>
      <article className="s s-review"><i className="chip" aria-hidden="true"></i>
        <p className="label">Series 02</p>
        <h3>Product Review</h3>
        <p>What a product claims, what is inside, what we like, what we don’t, and the verdict.</p>
        <p className="hex">#FFFFFF · Pure white</p>
      </article>
      <article className="s s-ingredient"><i className="chip" aria-hidden="true"></i>
        <p className="label">Series 03</p>
        <h3>Ingredient File</h3>
        <p>One ingredient at a time. What it does, what it doesn’t, and the myth around it.</p>
        <p className="hex">#F2EDE1 · Warm ivory</p>
      </article>
      <article className="s s-myth"><i className="chip" aria-hidden="true"></i>
        <p className="label">Series 04</p>
        <h3>Skin Myth</h3>
        <p>Things you have been told that are not quite true, and what is true instead.</p>
        <p className="hex">#6E2635 · Deep wine</p>
      </article>
    </div>
  </div>
</section>

<section className="desk" id="desk">
  <div className="wrap desk-grid">
    <div>
      <p className="label">How we work</p>
      <h2>Expensive doesn’t mean <em>effective.</em></h2>
    </div>
    <ol className="rules">
      <li><b>Independent.</b> We don’t sell skincare, and no brand pays for what we say about it.</li>
      <li><b>Sourced.</b> A number or a timeline comes from a study, a regulator or a dermatology body, and we name it.</li>
      <li><b>Short.</b> One idea per post, in as few words as it takes.</li>
      <li><b>Categories, not shopping lists.</b> Reviews look at product types and formulas. We don’t tell you what to buy.</li>
      <li><b>Not medical advice.</b> Guides are written from the health bodies and studies listed on each page, and have not been reviewed by a doctor. For a skin problem that worries you, see a dermatologist.</li>
    </ol>
  </div>
</section>

<section className="follow" id="follow">
  <div className="wrap">
    <p className="label">Follow the desk</p>
    <h2>New pages on Instagram, most days of the week.</h2>
    <p className="intro">Follow along, and save the posts you want to come back to.</p>
    <div className="cta"><a className="btn" href="https://www.instagram.com/the_skin_desk/" target="_blank" rel="noopener">Follow @the_skin_desk</a></div>
  </div>
</section>
    </main>
  );
}

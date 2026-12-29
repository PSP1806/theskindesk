import { briefs, meta, questions } from '@/lib/content';
import { Posts } from '@/components/Cards';

const DESC = 'One everyday skin question at a time, answered in plain words with the sources named.';
export const metadata = meta('Blog', DESC, 'blog/');

export default function Index() {
  return (
    <main id="main" className="page">
      <section className="page-head g-ingredient"><div className="wrap"><p className="label">Blog</p><h1>Questions people ask at home.</h1><p className="lede">{DESC}</p></div></section>
      <section className="news-band blog-list"><div className="wrap">
        <h2 id="briefs">The Weekly Desk Brief: all issues</h2><div className="news"><Posts items={briefs} /></div>
        <h2>Everyday questions</h2><div className="news"><Posts items={questions} /></div>
      </div></section>
    </main>
  );
}

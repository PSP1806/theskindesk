import { SITE, blogs, guides } from '@/lib/content';

export const dynamic = 'force-static';
export default () => ['', 'standards.html', ...guides.map(g => `guides/${g.slug}.html`), 'blog/', ...blogs.map(b => `blog/${b.slug}.html`)].map(p => ({ url: SITE + p }));

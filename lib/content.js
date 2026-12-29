import site from '@/content/site.json';
import { load } from './weekly';

export const SITE = 'https://theskindesk.com/';
export const LABEL = { news: 'Skin news', review: 'Read the label', ingredient: 'Skin basics', myth: 'Skin myth' };
export const { guides, news, questions, checked } = site;
export const briefs = load(); // newest issue first
export const blogs = [...briefs, ...questions];
if (new Set(blogs.map(b => b.slug)).size !== blogs.length) throw new Error('two blog pages share the same slug');

export const minutes = p => Math.max(1, Math.round(p.body.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length / 200));
export const day = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function meta(title, description, path, type = 'article') {
  const url = SITE + path;
  return {
    title: type === 'website' ? { absolute: title } : title, description,
    alternates: { canonical: url },
    openGraph: { siteName: 'The Skin Desk', title: type === 'website' ? 'The Skin Desk' : title, description: type === 'website' ? 'Your daily dose of skin intelligence. Science, news, ingredients and trends, without the marketing noise.' : description, type, url, images: [{ url: SITE + 'img/og.jpg', width: 1200, height: 630, alt: 'The Skin Desk' }] },
    twitter: { card: 'summary_large_image' },
  };
}

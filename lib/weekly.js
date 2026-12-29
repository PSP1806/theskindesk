/* Reads the weekly briefs in content/weekly/*.md. To add one, copy the last file, change the text and give it the next number.
   The top block needs: issue, slug, title, summary, category, sources_checked.
   Optional: focus (a short badge), date (YYYY-MM-DD, the real day it goes live) and updated (YYYY-MM-DD). Without a date the page shows only the issue number.
   Supports ## and ### headings, - and 1. lists, tables, **bold**, *italic*, [links](url) and [1] source numbers. */
import fs from 'node:fs';
import path from 'node:path';

const NEED = ['issue', 'slug', 'title', 'summary', 'category', 'sources_checked'];

const inline = t => t
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\[([^\]]+)\]\(([^)\s"]+)\)/g, (_, text, url) => `<a href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`)
  .replace(/\[(\d+(?:, \d+)*)\]/g, (_, n) => '[' + n.replace(/\d+/g, '<a href="#ref-$&" aria-label="Source $&">$&</a>') + ']')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\*(.+?)\*/g, '<i>$1</i>');

function table(rows) {
  const cells = rows.map(r => r.trim().replace(/^\|+|\|+$/g, '').split('|').map(c => inline(c.trim())));
  const top = cells[0].map(c => `<th scope="col">${c}</th>`).join('');
  const body = cells.slice(2).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('');
  return `<div class="study" tabindex="0" role="region" aria-label="Study table"><table><thead><tr>${top}</tr></thead><tbody>${body}</tbody></table></div>`;
}

export function render(text) {
  const out = [];
  let refs = false;
  for (const block of text.trim().split(/\n\s*\n/)) {
    const lines = block.trim().split('\n'), first = lines[0];
    const head = first.match(/^(##|###) (.+)/);
    if (first.startsWith('# ')) continue; // the page prints the title itself
    if (head) {
      refs = head[2].trim().toLowerCase() === 'references';
      out.push(`<h${head[1].length}>${inline(head[2])}</h${head[1].length}>`);
    } else if (first.startsWith('- ')) {
      out.push('<ul>' + lines.map(l => `<li>${inline(l.slice(2))}</li>`).join('') + '</ul>');
    } else if (/^\d+\. /.test(first)) {
      out.push(`<ol${refs ? ' class="srcs"' : ''}>` + lines.map(l => {
        const at = l.indexOf('. ');
        return `<li${refs ? ` id="ref-${l.slice(0, at)}"` : ''}>${inline(l.slice(at + 2))}</li>`;
      }).join('') + '</ol>');
    } else if (first.startsWith('|')) out.push(table(lines));
    else out.push(`<p>${inline(lines.join(' '))}</p>`);
  }
  // The verdict and its bullet points sit in a box at the top.
  if (out.length > 1 && ['<h2>The verdict</h2>', '<h2>In short</h2>'].includes(out[0])) out.splice(0, 2, `<section class="verdict">${out[0]}${out[1]}</section>`);
  return out.join('\n');
}

export function load() {
  const dir = path.join(process.cwd(), 'content', 'weekly');
  const briefs = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().map(f => {
    const [, top, ...rest] = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').split('---\n');
    const d = Object.fromEntries(top.trim().split('\n').map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
    const missing = NEED.filter(k => !d[k]);
    if (missing.length) throw new Error(`${f}: missing ${missing.join(', ')}`);
    for (const k of ['date', 'updated']) if (d[k] && !(/^\d{4}-\d\d-\d\d$/.test(d[k]) && new Date(d[k]).toISOString().startsWith(d[k]))) throw new Error(`${f}: ${k} must be a real day, YYYY-MM-DD`);
    const body = render(rest.join('---\n'));
    return {
      slug: d.slug, series: 'ingredient', title: d.title, desc: d.summary, date: d.date, updated: d.updated, checked: d.sources_checked,
      issue: d.issue, category: d.category, focus: d.focus || d.category, refs: body.split('<li id="ref-').length - 1,
      label: `Weekly Desk Brief · Issue ${d.issue} · ${d.category}`, body,
    };
  });
  for (const k of ['issue', 'slug']) if (new Set(briefs.map(b => b[k])).size !== briefs.length) throw new Error(`two weekly briefs share the same ${k}`);
  return briefs.sort((a, b) => b.issue - a.issue);
}

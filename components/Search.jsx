'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { spring } from './Motion';

const norm = t => t.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}%]+/gu, ' ');

export default function Search({ index }) {
  const [text, setText] = useState(''), [open, setOpen] = useState(false);
  const form = useRef(null);
  useEffect(() => {
    const away = e => { if (!form.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, []);
  const words = norm(text).trim().split(' ').filter(Boolean);
  const inTitle = x => words.filter(w => norm(x.title).includes(w)).length;
  const hits = words.length ? index.filter(x => words.every(w => norm(`${x.title} ${x.more} ${x.kind}`).includes(w))).sort((a, b) => inTitle(b) - inTitle(a)).slice(0, 6) : [];
  const show = open && words.length > 0;
  return (
    <form ref={form} role="search" className="relative mt-9 max-w-[560px]" onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}
      onSubmit={e => { e.preventDefault(); setOpen(true); if (hits[0]) location.href = hits[0].url; }}>
      <label htmlFor="q" className="mb-2 block text-sm font-bold">Search every guide and brief</label>
      <div className="flex gap-1.5 rounded-full border border-edge bg-white p-1.5 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-bronze">
        <input id="q" type="search" autoComplete="off" placeholder="Try melasma, dandruff, retinol" value={text} onFocus={() => setOpen(true)} onChange={e => { setText(e.target.value); setOpen(true); }}
          className="min-w-0 flex-1 border-0 bg-transparent py-2 pr-1.5 pl-4.5 text-base text-inherit outline-none placeholder:text-[#5E5A52] placeholder:opacity-100" />
        <button className="btn" type="submit">Search</button>
      </div>
      <AnimatePresence>
        {show && (
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={spring}
            className="glass absolute inset-x-0 top-[calc(100%+10px)] z-10 bg-white/93 p-2.5 text-[15px]">
            {hits.map(x => <a key={x.url} href={x.url} className="block rounded-[10px] px-3.5 py-2.5 leading-snug no-underline hover:bg-sand focus-visible:bg-sand"><span className="block text-[13px] font-bold text-bronze">{x.kind}</span>{x.title}</a>)}
            {!hits.length && <p className="m-0 px-3.5 py-2.5">Nothing found. Try one simpler word, such as acne.</p>}
          </motion.div>
        )}
      </AnimatePresence>
      <p className="sr-only" role="status">{show ? `${hits.length} results shown` : ''}</p>
    </form>
  );
}

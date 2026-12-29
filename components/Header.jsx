'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { spring } from './Motion';

const TOOLS = [['library', 'Flip through briefs'], ['compare', 'Compare trials'], ['ingredients', 'Ingredient analyser'], ['pairs', 'Pair checker']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const box = useRef(null), button = useRef(null);
  useEffect(() => {
    if (!open) return;
    const away = e => { if (!box.current.contains(e.target)) setOpen(false); };
    const key = e => { if (e.key === 'Escape') { setOpen(false); button.current.focus(); } };
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <header className="masthead sticky top-0 z-10 border-b border-charcoal/15">
      {/* The blur sits on its own layer, so the popover can blur the page too. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-alabaster/88 backdrop-blur-lg backdrop-saturate-150" />
      <div className="wrap mast">
        <a className="brand" href="/" aria-label="The Skin Desk, home"><img src="/img/logo.png" alt="The Skin Desk" width="66" height="70" /></a>
        <span className="rule" aria-hidden="true" />
        <ul className="cats" aria-label="What we cover"><li>Science</li><li>News</li><li>Ingredients</li><li>Trends</li></ul>
        <nav className="nav items-center" aria-label="Main">
          <a href="/#guides">Guides</a><a href="/blog/">Library</a><a href="/#news">News</a>
          <div ref={box} className="relative" onBlur={e => { if (e.relatedTarget && !box.current.contains(e.relatedTarget)) setOpen(false); }}>
            <button ref={button} type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-inherit">
              Tools<motion.span aria-hidden="true" animate={{ rotate: open ? 225 : 45 }} transition={spring} className="-mt-1 block size-[6px] border-0 border-r-2 border-b-2" />
            </button>
            <AnimatePresence>
              {open && (
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={spring}
                  className="glass absolute top-[calc(100%+16px)] -right-5 grid w-max bg-white/94 p-2.5 max-sm:right-auto max-sm:-left-28">
                  {TOOLS.map(([id, name]) => <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} className="rounded-[10px] px-3.5 py-2.5 hover:bg-sand">{name}</a>)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a href="/standards.html">Standards</a><a href="/#desk">About</a>
        </nav>
      </div>
    </header>
  );
}

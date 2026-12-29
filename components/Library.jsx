'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Pills from './Pills';
import { Reveal, spring } from './Motion';

const GROUPS = ['All', 'Skin', 'Hair', 'Actives', 'Sun', 'Cosmetics'];
const FACE = 'col-start-1 row-start-1 flex flex-col items-start rounded-2xl border border-edge/60 px-6.5 py-7 text-left backface-hidden';

function Flip({ brief: b, i }) {
  const [on, setOn] = useState(false);
  const front = useRef(null), link = useRef(null), used = useRef(false);
  useEffect(() => { if (used.current) (on ? link : front).current.focus({ preventScroll: true }); }, [on]);
  const turn = to => { used.current = true; setOn(to); };
  return (
    <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.04, layout: spring }} className="flip perspective-[1200px]">
      <motion.div animate={{ rotateY: on ? 180 : 0 }} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 130, damping: 15 }} className="grid h-full min-h-60 transform-3d sm:min-h-75">
        <button ref={front} type="button" inert={on} aria-expanded={on} onClick={() => turn(true)} className={`${FACE} cursor-pointer bg-white text-inherit`}>
          <span className="label">Issue {b.issue} · {b.group}</span>
          <span className="font-serif text-2xl leading-[1.16] font-extrabold tracking-[-.01em]">{b.title}</span>
          <span className="mt-auto pt-4.5 text-sm font-bold underline underline-offset-4">Turn over</span>
        </button>
        <div inert={!on} className={`${FACE} rotate-y-180 bg-charcoal text-alabaster`}>
          <p className="mt-0 mb-5 text-[17px]">{b.desc}</p>
          <a ref={link} className="btn mt-auto bg-champagne text-charcoal hover:bg-[#F3E4C2] focus-visible:outline-champagne" href={`/blog/${b.slug}.html`} aria-label={`Read: ${b.title}`}>Read the brief</a>
          <button type="button" onClick={() => turn(false)} className="mt-2.5 cursor-pointer border-0 bg-transparent px-0 py-2 text-sm font-bold text-inherit underline underline-offset-4 focus-visible:outline-champagne">Turn back</button>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Library({ briefs }) {
  const [group, setGroup] = useState('All'), [limit, setLimit] = useState(9);
  const fit = briefs.filter(b => group === 'All' || b.group === group), shown = fit.slice(0, limit);
  return (
    <section className="lux" id="library">
      <div className="wrap">
        <Reveal><p className="label">The library</p><h2>{briefs.length} briefs. Turn one over.</h2></Reveal>
        <Pills id="library-pill" label="Filter briefs by topic" items={GROUPS} value={group} onPick={g => { setGroup(g); setLimit(9); }} />
        <p className="sr-only" role="status">Showing {shown.length} of {fit.length} briefs</p>
        <div className="relative grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{shown.map((b, i) => <Flip key={b.slug} brief={b} i={i % 9} />)}</AnimatePresence>
        </div>
        <p className="mt-7 flex flex-wrap items-center gap-5">
          {fit.length > limit && <button type="button" className="btn" onClick={() => setLimit(limit + 9)}>Show more</button>}
          <a className="link" href="/blog/#briefs">All issues as a list</a>
        </p>
      </div>
    </section>
  );
}

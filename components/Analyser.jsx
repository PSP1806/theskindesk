'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal, spring } from './Motion';

export default function Analyser({ ingredients }) {
  const [want, setWant] = useState([]);
  const goals = [...new Set(ingredients.flatMap(x => x.goals))].sort();
  const fit = ingredients.filter(x => !want.length || x.goals.some(g => want.includes(g)));
  return (
    <section className="lux" id="ingredients">
      <div className="wrap">
        <Reveal><p className="label">Ingredient analyser</p><h2>What are you hoping to help?</h2>
          <p className="intro">Choose one or more. We show the ingredients our briefs link to any of them.</p></Reveal>
        <div role="group" aria-label="Skin goals" className="mb-9 flex flex-wrap gap-2.5">
          {goals.map(g => {
            const on = want.includes(g);
            return <motion.button key={g} type="button" aria-pressed={on} whileHover={{ y: -2, scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={spring} onClick={() => setWant(on ? want.filter(x => x !== g) : [...want, g])}
              className={`tag cursor-pointer rounded-full border border-edge px-4.5 py-2.5 text-sm font-bold transition-colors ${on ? 'bg-charcoal text-alabaster' : 'bg-white text-charcoal'}`}>{g}</motion.button>;
          })}
        </div>
        <p className="sr-only" role="status">{fit.length} {fit.length === 1 ? 'ingredient' : 'ingredients'} shown</p>
        <div className="relative grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {fit.map(x => (
              <motion.article key={x.key} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35, layout: spring }}
                className="item rounded-2xl border border-edge/60 bg-white px-6.5 py-7 text-base">
                <h3 className="m-0 font-serif text-[26px] leading-[1.15] font-extrabold">{x.name}</h3>
                <p className="mt-3 mb-4 inline-block rounded-[14px] bg-sand px-3 py-1 text-sm font-bold">{x.dose}</p>
                <p className="mt-0 mb-3"><b>May help:</b> {x.helps}</p><p className="mt-0 mb-3"><b>Take care:</b> {x.care}</p>
                <a className="link" href={`/blog/${x.slug}.html`} aria-label={`Read the brief on ${x.name}`}>Read the brief</a>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

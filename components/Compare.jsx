'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Pills from './Pills';
import { Reveal } from './Motion';

const RING = { cx: 60, cy: 60, r: 52, fill: 'none', strokeWidth: 9 };

function Gauge({ name, pct, tone }) {
  return (
    <div className="flex flex-col items-center gap-3.5 px-2.5 text-center font-bold">
      <div className="grid w-full max-w-[210px] place-items-center *:col-start-1 *:row-start-1">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="block w-full -rotate-90">
          <circle {...RING} stroke="rgba(255,255,255,.18)" />
          <motion.circle {...RING} stroke={tone} strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: pct / 100 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }} />
        </svg>
        <b className="font-serif text-[clamp(28px,4vw,44px)] leading-none font-extrabold">{pct}%</b>
      </div>
      <span>{name}</span>
    </div>
  );
}

export default function Compare({ trials }) {
  const [name, setName] = useState(trials[0].name);
  const t = trials.find(x => x.name === name);
  return (
    <section className="lux dark bg-[radial-gradient(circle_at_80%_10%,#4A4230,#1F1F22_55%)] text-alabaster" id="compare">
      <div className="wrap">
        <Reveal><p className="label">Side by side</p><h2>What the trials measured.</h2>
          <p className="intro">These are results from published studies, not our scores. Compare only the two dials in each panel.</p></Reveal>
        <Pills dark id="compare-pill" label="Choose a trial" items={trials.map(x => x.name)} value={name} onPick={setName} />
        <div className="glass overflow-hidden border-champagne/35 bg-white/8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={name} className="panel p-[clamp(24px,4vw,48px)]" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.28 }}>
              <p className="label">{t.measure}</p>
              <div className="mt-3 mb-7 grid grid-cols-2 [&>*+*]:border-0 [&>*+*]:border-l [&>*+*]:border-champagne/45">
                <Gauge {...t.a} tone="#E6CF9F" /><Gauge {...t.b} tone="#FAF8F3" />
              </div>
              <p className="max-w-[64ch]"><b>{t.who}.</b> {t.note}</p>
              <a className="link" href={`/blog/${t.slug}.html`}>Read the brief and its sources</a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

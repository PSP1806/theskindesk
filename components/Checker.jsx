'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from './Motion';

const EDGE = { ok: 'border-l-[#3F6B4A]', care: 'border-l-gold', stop: 'border-l-[#9B2C2C]', none: 'border-l-[#77736B]' };

export default function Checker({ ingredients, rules }) {
  const [a, setA] = useState('niacinamide'), [b, setB] = useState('vitaminc');
  const r = a === b ? rules.same : rules.pairs[[a, b].sort().join('+')] || rules.withAny[a] || rules.withAny[b] || rules.none;
  const pick = (id, label, value, set) => (
    <>
      <label htmlFor={id} className="mb-2 block text-sm font-bold">{label}</label>
      <select id={id} value={value} onChange={e => set(e.target.value)} className="mb-5 block w-full rounded-xl border border-edge bg-white px-3.5 py-3 text-base text-inherit">
        {ingredients.map(x => <option key={x.key} value={x.key}>{x.name}</option>)}
      </select>
    </>
  );
  return (
    <section className="lux bg-[linear-gradient(135deg,#EFE0BD,#F7F0E1_60%,#E9D6AB)]" id="pairs">
      <div className="wrap grid items-center gap-11 *:min-w-0 lg:grid-cols-2 lg:gap-16">
        <Reveal><p className="label">Pair checker</p><h2>Can I use these two together?</h2>
          <p className="intro">Answers come only from our briefs. This is general information. It cannot replace advice from a doctor who has seen your skin.</p></Reveal>
        <div className="glass p-[clamp(24px,3vw,40px)]">
          {pick('a', 'First ingredient', a, setA)}{pick('b', 'Second ingredient', b, setB)}
          <div role="status" className={`answer rounded-xl border-0 border-l-6 bg-white p-5.5 ${EDGE[r.level]}`}>
            <motion.div key={a + b} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <b className="font-serif text-[25px] leading-tight font-extrabold">{r.title}</b>
              <p className="mt-2 mb-3 text-base">{r.text}</p>
              {[a, b].includes('retinoid') && <p className="mt-2 mb-3 text-base">Avoid retinoids in pregnancy unless your doctor says otherwise.</p>}
              {r.slug && <a className="link" href={`/blog/${r.slug}.html`}>Read the brief</a>}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

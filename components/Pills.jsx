'use client';
import { motion } from 'framer-motion';

/* A row of choices. The highlight glides to the chosen one. */
export default function Pills({ id, label, items, value, onPick, dark }) {
  return (
    <div role="group" aria-label={label} className={`mb-9 flex w-fit max-w-full flex-wrap gap-1 rounded-[28px] p-1.5 ${dark ? 'bg-white/12' : 'bg-sand'}`}>
      {items.map(x => {
        const on = x === value;
        return (
          <button key={x} type="button" aria-pressed={on} onClick={() => onPick(x)}
            className={`relative cursor-pointer rounded-full border-0 bg-transparent px-3.5 py-2.5 text-sm font-bold transition-colors sm:px-4.5 ${on === !!dark ? 'text-charcoal' : 'text-alabaster'}`}>
            {on && <motion.span layoutId={id} aria-hidden="true" transition={{ type: 'spring', stiffness: 380, damping: 32 }} style={{ borderRadius: 999 }} className={`absolute inset-0 ${dark ? 'bg-champagne' : 'bg-charcoal'}`} />}
            <span className="relative">{x}</span>
          </button>
        );
      })}
    </div>
  );
}

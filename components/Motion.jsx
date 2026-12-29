'use client';
import { motion, MotionConfig, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

export const spring = { type: 'spring', stiffness: 320, damping: 22 };
export const Calm = ({ children }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

/* Fades up once when it scrolls into view. i staggers neighbours. */
export function Reveal({ i = 0, className = '', children }) {
  return (
    <motion.div className={`reveal ${className}`} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }} transition={{ duration: 0.8, delay: Math.min(i, 6) * 0.07, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

export const Lift = ({ children, ...props }) => <motion.a whileHover={{ y: -6 }} whileTap={{ scale: 0.99 }} transition={spring} {...props}>{children}</motion.a>;

export function Hairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="pointer-events-none fixed inset-x-0 top-0 z-20 h-[3px] origin-left bg-gold" />;
}

function Orb({ speed, className }) {
  const calm = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, v => (calm ? 0 : Math.min(v, 1400) * speed));
  return <motion.i style={{ y }} className={`absolute rounded-full will-change-transform ${className}`} />;
}

export const Orbs = () => (
  <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
    <Orb speed={0.28} className="-top-40 -right-30 size-[540px] bg-[radial-gradient(circle,#E9D6AB,rgba(233,214,171,0)_68%)]" />
    <Orb speed={0.16} className="top-75 -left-40 size-[420px] border-2 border-gold/45" />
    <Orb speed={0.4} className="top-15 left-[44%] size-[220px] border-2 border-gold/40" />
  </div>
);

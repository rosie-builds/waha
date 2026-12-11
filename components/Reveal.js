'use client';

import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 0.61, 0.36, 1];

export default function Reveal({ children, delay = 0, y = 26, className, as = 'div', once = true }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Tag>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";

/*
  Wraps every page, so moving between pages fades in smoothly.
  Only opacity is animated: a transform or filter here would break
  position: fixed (the navbar and mobile menu) on every page.
*/
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface BlurFadeProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function BlurFade({ children, delay = 0, className }: BlurFadeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

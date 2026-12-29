"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

// Minimal fade up for sections. Reduced motion is handled via the
// `.fade-in` rule in globals.css so SSR markup stays identical.
export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`fade-in ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-14 left-0 right-0 z-40 h-[2px] bg-accent origin-left pointer-events-none"
      style={{ scaleX }}
    />
  );
}

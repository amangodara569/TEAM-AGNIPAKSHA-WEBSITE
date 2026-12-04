"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import {
  MOTION_DUR_BASE,
  MOTION_EASE,
  REVEAL_OFFSET_Y,
  REVEAL_VIEWPORT_AMOUNT,
} from "@/lib/constants";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const { shouldReduceMotion: prefersReducedMotion } = usePreferences();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: REVEAL_VIEWPORT_AMOUNT }}
      transition={{ duration: MOTION_DUR_BASE, ease: MOTION_EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

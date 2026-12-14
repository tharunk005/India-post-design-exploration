"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { MotionPreset } from "@/design-system/types";
import { cn } from "@/lib/cn";

export interface RevealProps {
  children: ReactNode;
  /** Pass the active design system's motion preset. */
  preset: MotionPreset;
  /** Optional delay for staggering siblings, in milliseconds. */
  delayMs?: number;
  className?: string;
}

/**
 * Restrained enter animation for content blocks.
 *
 * - Runs once, when the block enters the viewport.
 * - Automatically becomes a plain element for users who prefer reduced motion.
 * - Values come from the variant's motion preset, not from ad-hoc numbers.
 */
export function Reveal({
  children,
  preset,
  delayMs = 0,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: preset.distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: preset.durationMs / 1000,
        delay: delayMs / 1000,
        ease: preset.ease,
      }}
    >
      {children}
    </motion.div>
  );
}

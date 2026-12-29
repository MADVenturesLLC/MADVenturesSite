"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { useMotionPermission } from "./motion-permission";

/**
 * The exported page and the paused state always use the final position.
 * Explicit keyframes let Motion play after hydration without first masking
 * text or leaving a hidden starting state if JS is interrupted.
 */
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const viewport = { once: true, margin: "0px 0px -4% 0px" } as const;
const settle = { y: 0, transition: { duration: 0 } };

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "header";
}) {
  const { allowed } = useMotionPermission();
  const Cmp = motion[as];

  return (
    <Cmp
      className={className}
      initial={false}
      animate={settle}
      whileInView={allowed ? { y: [y, 0], transition: { duration: .7, ease: EASE_OUT_EXPO, delay } } : undefined}
      viewport={viewport}
    >
      {children}
    </Cmp>
  );
}

export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol";
}) {
  const { allowed } = useMotionPermission();
  const Cmp = motion[as];

  return (
    <Cmp
      className={className}
      initial={false}
      animate="still"
      whileInView={allowed ? "enter" : undefined}
      viewport={viewport}
      variants={{ enter: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Cmp>
  );
}

const itemVariants: Variants = {
  still: settle,
  enter: { y: [16, 0], transition: { duration: .72, ease: EASE_OUT_EXPO } },
};

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Cmp = motion[as];
  return (
    <Cmp className={className} variants={itemVariants}>
      {children}
    </Cmp>
  );
}

export function StatementReveal({ text, className }: { text: string; className?: string }) {
  const { allowed } = useMotionPermission();
  return (
    <motion.span
      className={className}
      initial={false}
      animate={allowed ? { y: [10, 0], transition: { duration: .8, ease: EASE_OUT_EXPO } } : settle}
    >
      {text}
    </motion.span>
  );
}

export function DrawRule({ className }: { className?: string }) {
  const { allowed } = useMotionPermission();
  return (
    <motion.hr
      className={className ?? "rule"}
      initial={false}
      animate={{ scaleX: 1, transition: { duration: 0 } }}
      whileInView={allowed ? { scaleX: [0, 1], transition: { duration: 1.1, ease: EASE_OUT_EXPO } } : undefined}
      viewport={viewport}
      style={{ transformOrigin: "left" }}
    />
  );
}

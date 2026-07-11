"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

interface RevealProps extends PropsWithChildren {
  className?: string;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  /** Render as a different element. */
  as?: "div" | "section" | "article" | "li" | "span";
}

/**
 * The site-wide scroll reveal: blur → sharp, fade, slide.
 * Fires once at 25% visibility. Fully disabled under reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  return (
    <Comp
      className={cn(className)}
      initial={
        reduce ? false : { opacity: 0, y, filter: "blur(12px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Comp>
  );
}

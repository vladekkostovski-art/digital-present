"use client";

import type { PropsWithChildren } from "react";
import { useTilt } from "@/hooks/use-tilt";
import { cn } from "@/lib/utils";

interface TiltCardProps extends PropsWithChildren {
  className?: string;
  maxDeg?: number;
}

/**
 * Perspective tilt wrapper with a pointer-tracked glow layer.
 * Used for portfolio cards.
 */
export function TiltCard({ children, className, maxDeg = 8 }: TiltCardProps) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(maxDeg);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor-hover
      className={cn("group relative will-change-transform", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* pointer-tracked glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[var(--radius)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(480px circle at var(--glow-x,50%) var(--glow-y,50%), var(--glow-primary), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}

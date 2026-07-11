"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium transition-[box-shadow,background-color,border-color,color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-primary to-secondary text-white shadow-[0_8px_32px_-8px_var(--glow-primary)] hover:shadow-[0_12px_48px_-8px_var(--glow-primary),0_0_32px_-4px_var(--glow-secondary)]",
        glass:
          "glass text-foreground hover:border-border-glass-strong",
        ghost:
          "text-muted hover:text-foreground",
      },
      size: {
        sm: "h-10 px-5 text-sm rounded-full",
        md: "h-12 px-7 text-sm rounded-full",
        lg: "h-14 px-9 text-base rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Magnetic cursor pull. Enabled by default for primary CTAs. */
  magnetic?: boolean;
}

/** Spawns a single ripple ink at the click position. */
function spawnRipple(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ink = document.createElement("span");
  ink.className = "ripple-ink";
  ink.style.width = ink.style.height = `${size}px`;
  ink.style.left = `${e.clientX - rect.left - size / 2}px`;
  ink.style.top = `${e.clientY - rect.top - size / 2}px`;
  el.appendChild(ink);
  window.setTimeout(() => ink.remove(), 700);
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, magnetic = false, onClick, onMouseMove, onMouseLeave, ...props },
    forwardedRef,
  ) => {
    const Comp = asChild ? Slot : "button";
    const { ref: magRef, onMouseMove: magMove, onMouseLeave: magLeave } =
      useMagnetic<HTMLButtonElement>(0.22);

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        (magRef as React.MutableRefObject<HTMLButtonElement | null>).current =
          node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef, magRef],
    );

    return (
      <Comp
        ref={setRefs}
        data-cursor-hover
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          spawnRipple(e);
          onClick?.(e);
        }}
        onMouseMove={(e: React.MouseEvent<HTMLButtonElement>) => {
          if (magnetic) magMove(e);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
          if (magnetic) magLeave();
          onMouseLeave?.(e);
        }}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

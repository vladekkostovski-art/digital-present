"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={cn(
      "glass h-13 w-full rounded-2xl px-5 text-base text-foreground placeholder:text-faint transition-colors focus:border-primary/60 focus:outline-none",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };

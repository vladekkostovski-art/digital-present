"use client";

import { useTranslations } from "next-intl";
import { useIntroStore } from "@/stores/intro-store";
import { cn } from "@/lib/utils";

/**
 * The monochrome navigation mark. The intro's 3D logo flies into this
 * slot (#nav-logo-slot) and hands off. Rotation happens ONLY on hover —
 * one smooth, damped revolution — so it never distracts.
 */
export function NavLogo() {
  const done = useIntroStore((s) => s.done);
  const t = useTranslations("meta");

  return (
    <a
      href="#top"
      aria-label={t("title")}
      className="group flex items-center gap-3"
      data-cursor-hover
    >
      <span
        id="nav-logo-slot"
        className={cn(
          "block size-9 text-foreground transition-opacity duration-700",
          done ? "opacity-100" : "opacity-0",
        )}
      >
        <svg
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
          className="size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[360deg]"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            fill="currentColor"
            d="M96 64 H240 C346 64 432 150 432 256 C432 362 346 448 240 448 H96 V64 Z M176 144 V368 H240 C302 368 352 318 352 256 C352 194 302 144 240 144 H176 Z"
          />
          <circle cx="416" cy="112" r="44" fill="currentColor" />
        </svg>
      </span>
      <span
        className={cn(
          "hidden text-[15px] font-semibold tracking-tight transition-opacity duration-700 sm:block",
          done ? "opacity-100" : "opacity-0",
        )}
      >
        Digital-Present
      </span>
    </a>
  );
}

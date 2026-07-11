"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useIntroStore } from "@/stores/intro-store";

const Logo3D = dynamic(
  () => import("./logo-3d").then((m) => m.Logo3D),
  { ssr: false },
);

const SESSION_KEY = "dp-intro-done";
const TEXT_KEYS = ["l1", "l2", "l3", "l4", "l5", "l6", "l7"] as const;

/**
 * Cinematic opening: near-black screen → the color logo enters from the
 * right as a rotating 3D object → offer lines appear sequentially and
 * remain → short hold in the center → the logo shrinks, flies into the
 * navigation slot and hands off to the monochrome mark.
 *
 * Plays once per session. Skippable via button, Escape, or scroll.
 * Fully bypassed under prefers-reduced-motion.
 */
export function IntroSequence() {
  const t = useTranslations("intro");
  const { finish, setPlaying } = useIntroStore();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    setMounted(true);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const seen = sessionStorage.getItem(SESSION_KEY) === "1";

    if (reduce || seen) {
      finish();
      return;
    }
    setVisible(true);
    setPlaying(true);
  }, [finish, setPlaying]);

  useEffect(() => {
    if (!visible) return;

    const overlay = overlayRef.current;
    const logoWrap = logoWrapRef.current;
    const textWrap = textWrapRef.current;
    if (!overlay || !logoWrap || !textWrap) return;

    document.documentElement.style.overflow = "hidden";

    const end = () => {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.documentElement.style.overflow = "";
      finish();
      setVisible(false);
    };

    const lines = textWrap.querySelectorAll("[data-intro-line]");

    const tl = gsap.timeline({ onComplete: end });
    tlRef.current = tl;

    // 1 — logo enters from the right while the scene breathes in
    tl.fromTo(
      overlay,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" },
    )
      .fromTo(
        logoWrap,
        { x: "42vw", opacity: 0, scale: 0.85 },
        { x: 0, opacity: 1, scale: 1, duration: 2.2, ease: "power3.inOut" },
        0.2,
      )
      // 2 — offer lines appear sequentially and remain visible
      .fromTo(
        lines,
        { opacity: 0, y: 24, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.55,
          stagger: 0.32,
          ease: "power2.out",
        },
        0.9,
      )
      // 3 — hold in the center
      .to({}, { duration: 0.5 })
      // 4 — FLIP: shrink + fly into the navigation logo slot
      .add(() => {
        const slot = document.getElementById("nav-logo-slot");
        if (!slot) return;
        const target = slot.getBoundingClientRect();
        const current = logoWrap.getBoundingClientRect();
        const scale = target.width / current.width;
        gsap.to(logoWrap, {
          x:
            target.left +
            target.width / 2 -
            (current.left + current.width / 2),
          y:
            target.top +
            target.height / 2 -
            (current.top + current.height / 2),
          scale,
          duration: 1.1,
          ease: "power3.inOut",
        });
      })
      // reserve the flight window inside the timeline
      .to({}, { duration: 1.1 })
      .to(
        textWrap,
        { opacity: 0, y: -20, duration: 0.6, ease: "power2.in" },
        "<",
      )
      // 5 — crossfade overlay away as the mono nav logo takes over
      .to(
        overlay,
        { opacity: 0, duration: 0.7, ease: "power2.inOut" },
        "-=0.5",
      );

    const skip = () => tl.progress(1);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    const onWheel = () => skip();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true, once: true });
    window.addEventListener("touchmove", onWheel, {
      passive: true,
      once: true,
    });

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onWheel);
      document.documentElement.style.overflow = "";
      tl.kill();
    };
  }, [visible, finish]);

  if (!mounted || !visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-100 flex items-center justify-center bg-[#030306]"
      role="dialog"
      aria-label={t("lines.l1")}
    >
      {/* breathing gradient backdrop */}
      <div
        aria-hidden
        className="aura aura-primary animate-pulse-soft"
        style={{ width: "60vw", height: "60vw", top: "-20%", right: "-10%" }}
      />
      <div
        aria-hidden
        className="aura aura-secondary animate-pulse-soft"
        style={{
          width: "50vw",
          height: "50vw",
          bottom: "-15%",
          left: "-10%",
          animationDelay: "2s",
        }}
      />

      <div className="relative flex w-full max-w-6xl flex-col items-center gap-10 px-6 md:flex-row md:justify-center md:gap-20">
        {/* 3D logo */}
        <div
          ref={logoWrapRef}
          className="size-56 shrink-0 opacity-0 md:size-80"
        >
          <Logo3D spinSpeed={0.5} />
        </div>

        {/* sequential offer lines */}
        <div
          ref={textWrapRef}
          className="flex flex-col items-center gap-2.5 text-center md:items-start md:text-left"
        >
          <p
            data-intro-line
            className="text-lg font-medium text-white/90 opacity-0 md:text-2xl"
          >
            {t("lines.l1")}
          </p>
          <p
            data-intro-line
            className="gradient-text font-mono text-6xl font-semibold opacity-0 md:text-8xl"
          >
            {t("lines.l2")}
          </p>
          <p data-intro-line className="text-white/60 opacity-0 md:text-lg">
            {t("lines.l3")}
          </p>
          <p data-intro-line className="text-white/60 opacity-0 md:text-lg">
            {t("lines.l4")}
          </p>
          <p data-intro-line className="text-white/60 opacity-0 md:text-lg">
            {t("lines.l5")}
          </p>
          <p data-intro-line className="text-white/60 opacity-0 md:text-lg">
            {t("lines.l6")}
          </p>
          <p
            data-intro-line
            className="mt-1 font-mono text-2xl font-medium text-white opacity-0 md:text-3xl"
          >
            {t("lines.l7")}
          </p>
        </div>
      </div>

      <button
        onClick={() => tlRef.current?.progress(1)}
        className="absolute bottom-8 right-8 rounded-full border border-white/15 px-5 py-2 text-sm text-white/60 transition-colors hover:border-white/40 hover:text-white"
      >
        {t("skip")}
      </button>
    </div>
  );
}

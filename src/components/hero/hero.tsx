"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowDown, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { useIntroStore } from "@/stores/intro-store";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const HeroBackground = dynamic(() => import("./hero-background"), {
  ssr: false,
});

const scrollTo = (id: string) => {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function Hero() {
  const t = useTranslations("hero");
  const done = useIntroStore((s) => s.done);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [webglActive, setWebglActive] = useState(false);

  // Mount WebGL only while the hero is on screen — full teardown after.
  useEffect(() => {
    if (reduce) return;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setWebglActive(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  // Gentle parallax on the content as the hero scrolls away.
  useEffect(() => {
    if (reduce) return;
    const content = contentRef.current;
    const section = sectionRef.current;
    if (!content || !section) return;
    const st = gsap.to(content, {
      y: -60,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    return () => {
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, [reduce]);

  const reveal = (delay: number) => ({
    initial: reduce
      ? undefined
      : { opacity: 0, y: 28, filter: "blur(10px)" },
    animate:
      done || reduce
        ? { opacity: 1, y: 0, filter: "blur(0px)" }
        : undefined,
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-svh items-center justify-center overflow-hidden"
      aria-label={t("headline1")}
    >
      {/* Soft gradient light waves — DOM auras, always on */}
      <div
        aria-hidden
        className="aura aura-primary animate-pulse-soft"
        style={{ width: "70vw", height: "70vw", top: "-25%", left: "-15%" }}
      />
      <div
        aria-hidden
        className="aura aura-secondary animate-pulse-soft"
        style={{
          width: "60vw",
          height: "60vw",
          bottom: "-30%",
          right: "-15%",
          animationDelay: "2.5s",
        }}
      />
      <div
        aria-hidden
        className="aura animate-pulse-soft"
        style={{
          width: "40vw",
          height: "40vw",
          top: "30%",
          right: "10%",
          background:
            "radial-gradient(circle, rgba(236,72,153,0.10), transparent 70%)",
          animationDelay: "4s",
        }}
      />

      {/* WebGL atmosphere */}
      {webglActive && !reduce && (
        <div aria-hidden className="absolute inset-0">
          <HeroBackground />
        </div>
      )}

      {/* Content */}
      <div
        ref={contentRef}
        className="container-site relative z-10 flex flex-col items-center pb-24 pt-36 text-center"
      >
        <motion.h1
          {...reveal(0.1)}
          className="display max-w-5xl text-[clamp(2.75rem,7vw,6.5rem)]"
        >
          {t("headline1")}{" "}
          <span className="gradient-text">{t("headline2")}</span>
        </motion.h1>

        <motion.p
          {...reveal(0.25)}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          {...reveal(0.4)}
          className="mt-11 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button size="lg" magnetic onClick={() => scrollTo("contact")}>
            {t("ctaPrimary")}
          </Button>
          <Button
            size="lg"
            variant="glass"
            onClick={() => scrollTo("contact")}
          >
            {t("ctaSecondary")}
          </Button>
        </motion.div>

        <motion.ul
          {...reveal(0.55)}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted"
        >
          {(["trust1", "trust2", "trust3"] as const).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <Check className="size-4 text-primary" aria-hidden />
              {t(k)}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Scroll indicator */}
      <motion.button
        {...reveal(0.9)}
        onClick={() => scrollTo("offer")}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-widest text-faint uppercase transition-colors hover:text-foreground"
        aria-label={t("scroll")}
      >
        {t("scroll")}
        <ArrowDown className="size-4 animate-bounce" aria-hidden />
      </motion.button>
    </section>
  );
}

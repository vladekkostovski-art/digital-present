"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";

const ITEMS = ["t1", "t2", "t3", "t4"] as const;

export function Testimonials() {
  const t = useTranslations("testimonials");
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + ITEMS.length) % ITEMS.length);
  };

  const key = ITEMS[index];

  return (
    <section className="section">
      <div className="container-site max-w-4xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <Reveal>
          <div className="glass relative overflow-hidden p-10 md:p-14">
            <Quote
              className="absolute right-8 top-8 size-16 text-primary/10"
              aria-hidden
            />
            <div className="relative min-h-48 md:min-h-40">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={key}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -48 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="text-xl leading-relaxed md:text-2xl">
                    „{t(`items.${key}.quote`)}"
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="font-semibold">{t(`items.${key}.name`)}</p>
                    <p className="text-sm text-muted">
                      {t(`items.${key}.role`)}
                    </p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-1.5" role="tablist">
                {ITEMS.map((k, i) => (
                  <button
                    key={k}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`${i + 1}/${ITEMS.length}`}
                    onClick={() => {
                      setDir(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-400 ${
                      i === index
                        ? "w-8 bg-primary"
                        : "w-3 bg-border-glass-strong hover:bg-faint"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label={t("prev")}
                  data-cursor-hover
                  className="flex size-11 items-center justify-center rounded-full border border-border-glass text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label={t("next")}
                  data-cursor-hover
                  className="flex size-11 items-center justify-center rounded-full border border-border-glass text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

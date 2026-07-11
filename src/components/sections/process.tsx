"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";

const STEPS = ["s1", "s2", "s3", "s4"] as const;

export function Process() {
  const t = useTranslations("process");

  return (
    <section id="process" className="section">
      <div className="container-site">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <ol className="relative grid gap-6 md:grid-cols-4">
          {/* connecting line (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-border-glass-strong to-transparent md:block"
          />
          {STEPS.map((key, i) => (
            <Reveal key={key} delay={i * 0.12} as="li">
              <div className="relative h-full pt-1 md:pt-0">
                <div className="glass glass-hover h-full p-7 md:pt-16">
                  <span className="gradient-text absolute left-7 top-6 font-mono text-4xl font-semibold md:left-1/2 md:-top-1 md:-translate-x-1/2 md:bg-bg md:px-3">
                    0{i + 1}
                  </span>
                  <h3 className="mt-10 text-lg font-semibold md:mt-0 md:text-center">
                    {t(`steps.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:text-center">
                    {t(`steps.${key}.desc`)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

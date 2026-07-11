"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";
import { TiltCard } from "@/components/effects/tilt-card";
import { DeviceMockup } from "./device-mockup";

/** Six demo projects for the German market — industry-tinted mockups. */
const PROJECTS = [
  { key: "dental", hue: ["#0ea5e9", "#22d3ee"] },
  { key: "restaurant", hue: ["#b45309", "#ef4444"] },
  { key: "craft", hue: ["#92400e", "#d97706"] },
  { key: "law", hue: ["#1e3a8a", "#475569"] },
  { key: "realestate", hue: ["#065f46", "#10b981"] },
  { key: "fitness", hue: ["#7c3aed", "#ec4899"] },
] as const;

export function Portfolio() {
  const t = useTranslations("portfolio");

  return (
    <section id="portfolio" className="section">
      <div
        aria-hidden
        className="aura aura-primary"
        style={{ width: "50vw", height: "50vw", bottom: "0%", right: "-20%" }}
      />
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map(({ key, hue }, i) => (
            <Reveal key={key} delay={(i % 3) * 0.08} as="li">
              <TiltCard className="h-full">
                <article className="glass h-full overflow-hidden p-4">
                  <DeviceMockup
                    hue={[...hue] as [string, string]}
                    name={t(`projects.${key}.name`)}
                    industry={t(`projects.${key}.industry`)}
                  />
                  <div className="flex items-start justify-between gap-4 p-4">
                    <div>
                      <p className="eyebrow text-[11px]!">
                        {t(`projects.${key}.industry`)}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold">
                        {t(`projects.${key}.name`)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {t(`projects.${key}.desc`)}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-border-glass text-muted transition-all duration-400 group-hover:border-primary group-hover:text-primary"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

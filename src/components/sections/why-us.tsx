"use client";

import { useTranslations } from "next-intl";
import { PenTool, Zap, HeartHandshake, Search } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";
import { Counter } from "@/components/effects/counter";

const PILLARS = [
  { key: "design", Icon: PenTool },
  { key: "speed", Icon: Zap },
  { key: "care", Icon: HeartHandshake },
  { key: "visibility", Icon: Search },
] as const;

const COUNTERS = ["projects", "years", "satisfaction", "uptime"] as const;

export function WhyUs() {
  const t = useTranslations("why");

  return (
    <section className="section">
      <div
        aria-hidden
        className="aura aura-secondary"
        style={{ width: "45vw", height: "45vw", top: "20%", left: "-20%" }}
      />
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={i * 0.08}>
              <div className="glass glass-hover h-full p-8">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-6 text-lg font-semibold">
                  {t(`pillars.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(`pillars.${key}.desc`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Counters */}
        <Reveal delay={0.15} className="mt-20">
          <dl className="glass grid grid-cols-2 gap-y-10 p-10 md:grid-cols-4">
            {COUNTERS.map((key) => (
              <div key={key} className="text-center">
                <dd className="gradient-text font-mono text-4xl font-semibold md:text-5xl">
                  <Counter
                    value={Number(t(`counters.${key}.value`))}
                    suffix={t(`counters.${key}.suffix`)}
                  />
                </dd>
                <dt className="mt-2 text-sm text-muted">
                  {t(`counters.${key}.label`)}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

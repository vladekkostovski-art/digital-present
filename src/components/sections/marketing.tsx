"use client";

import { useTranslations } from "next-intl";
import { Search, MapPin, MousePointerClick } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";
import { Counter } from "@/components/effects/counter";

const FEATURES = [
  { key: "seo", Icon: Search },
  { key: "profile", Icon: MapPin },
  { key: "ads", Icon: MousePointerClick },
] as const;

export function Marketing() {
  const t = useTranslations("marketing");

  return (
    <section className="section">
      <div
        aria-hidden
        className="aura aura-secondary"
        style={{ width: "45vw", height: "45vw", top: "10%", right: "-15%" }}
      />
      <div className="container-site grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
          <div className="space-y-4">
            {FEATURES.map(({ key, Icon }, i) => (
              <Reveal key={key} delay={i * 0.08}>
                <div className="glass glass-hover flex gap-4 p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-medium">
                      {t(`features.${key}.title`)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {t(`features.${key}.desc`)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* The stat */}
        <Reveal delay={0.15}>
          <figure className="glass relative overflow-hidden p-12 text-center lg:p-16">
            <div
              aria-hidden
              className="aura aura-primary"
              style={{
                width: "120%",
                height: "120%",
                top: "-40%",
                left: "-10%",
                opacity: 0.35,
              }}
            />
            <p className="gradient-text relative font-mono text-[clamp(5rem,10vw,8rem)] font-semibold leading-none">
              <Counter value={Number(t("statValue"))} suffix="%" />
            </p>
            <figcaption className="relative mx-auto mt-4 max-w-xs text-lg text-muted">
              {t("stat")}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

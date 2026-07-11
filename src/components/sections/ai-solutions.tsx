"use client";

import { useTranslations } from "next-intl";
import { Bot, Workflow, Lightbulb, MessageCircle } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";

const FEATURES = [
  { key: "chatbot", Icon: Bot },
  { key: "automation", Icon: Workflow },
  { key: "consulting", Icon: Lightbulb },
] as const;

export function AiSolutions() {
  const t = useTranslations("ai");

  return (
    <section className="section">
      <div
        aria-hidden
        className="aura aura-primary"
        style={{ width: "45vw", height: "45vw", bottom: "0", left: "-15%" }}
      />
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={i * 0.08} as="li">
              <div className="glass glass-hover h-full p-8">
                <Icon className="size-6 text-secondary" aria-hidden />
                <h3 className="mt-5 font-semibold">
                  {t(`features.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(`features.${key}.desc`)}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.2}>
          <p className="mt-10 flex items-center justify-center gap-2 text-sm text-muted">
            <MessageCircle className="size-4 text-secondary" aria-hidden />
            {t("hint")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

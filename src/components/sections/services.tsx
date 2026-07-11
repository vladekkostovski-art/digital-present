"use client";

import { useTranslations } from "next-intl";
import {
  Globe,
  FileText,
  Target,
  Building2,
  Search,
  TrendingUp,
  MapPin,
  Server,
  Wrench,
  Workflow,
  Bot,
  Palette,
  Headphones,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";

const GROUPS = [
  {
    key: "web",
    items: [
      { key: "websites", Icon: Globe },
      { key: "onepage", Icon: FileText },
      { key: "landing", Icon: Target },
      { key: "corporate", Icon: Building2 },
    ],
  },
  {
    key: "marketing",
    items: [
      { key: "seo", Icon: Search },
      { key: "googleMarketing", Icon: TrendingUp },
      { key: "businessProfile", Icon: MapPin },
    ],
  },
  {
    key: "ai",
    items: [
      { key: "aiAutomation", Icon: Workflow },
      { key: "chatbots", Icon: Bot },
    ],
  },
  {
    key: "care",
    items: [
      { key: "hosting", Icon: Server },
      { key: "maintenance", Icon: Wrench },
      { key: "brand", Icon: Palette },
      { key: "support", Icon: Headphones },
    ],
  },
] as const;

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="services" className="section">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="space-y-14">
          {GROUPS.map((group, gi) => (
            <div key={group.key}>
              <Reveal delay={gi * 0.05}>
                <h3 className="eyebrow mb-6">{t(`groups.${group.key}`)}</h3>
              </Reveal>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map(({ key, Icon }, i) => (
                  <Reveal key={key} delay={i * 0.06} as="li">
                    <div className="glass glass-hover h-full p-7">
                      <Icon className="size-6 text-primary" aria-hidden />
                      <h4 className="mt-5 font-semibold">
                        {t(`items.${key}.title`)}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {t(`items.${key}.desc`)}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

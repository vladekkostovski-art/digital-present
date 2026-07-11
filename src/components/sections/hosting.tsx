"use client";

import { useTranslations } from "next-intl";
import {
  Server,
  Lock,
  DatabaseBackup,
  RefreshCw,
  Activity,
  Gauge,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";

const FEATURES = [
  { key: "servers", Icon: Server },
  { key: "ssl", Icon: Lock },
  { key: "backups", Icon: DatabaseBackup },
  { key: "updates", Icon: RefreshCw },
  { key: "monitoring", Icon: Activity },
  { key: "speed", Icon: Gauge },
] as const;

export function Hosting() {
  const t = useTranslations("hosting");

  return (
    <section className="section">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={(i % 3) * 0.08} as="li">
              <div className="glass glass-hover h-full p-7">
                <Icon className="size-6 text-primary" aria-hidden />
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
      </div>
    </section>
  );
}

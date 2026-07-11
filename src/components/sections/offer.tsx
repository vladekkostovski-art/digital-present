"use client";

import { useTranslations } from "next-intl";
import { Server, Wrench, ShieldCheck, TrendingUp } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";
import { Button } from "@/components/ui/button";

const INCLUDED = [
  { key: "hosting", Icon: Server },
  { key: "maintenance", Icon: Wrench },
  { key: "security", Icon: ShieldCheck },
  { key: "marketing", Icon: TrendingUp },
] as const;

/**
 * The transparent pricing equation — the site's core argument.
 * Website 0 € + 99 €/month = a fully managed digital presence.
 */
export function Offer() {
  const t = useTranslations("offer");

  return (
    <section id="offer" className="section">
      <div
        aria-hidden
        className="aura aura-primary"
        style={{ width: "50vw", height: "50vw", top: "10%", right: "-20%" }}
      />
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("intro")}
        />

        {/* The equation */}
        <Reveal className="mx-auto flex max-w-4xl flex-col items-stretch gap-4 md:flex-row md:items-center">
          <div className="glass glass-hover flex-1 p-8 text-center">
            <p className="text-sm text-muted">{t("websiteLabel")}</p>
            <p className="gradient-text mt-2 font-mono text-6xl font-semibold">
              {t("websitePrice")}
            </p>
            <p className="mt-2 text-sm text-faint">{t("websiteNote")}</p>
          </div>

          <span
            aria-hidden
            className="text-center font-mono text-3xl text-faint"
          >
            {t("plus")}
          </span>

          <div className="glass glass-hover flex-1 p-8 text-center">
            <p className="text-sm text-muted">{t("monthlyLabel")}</p>
            <p className="mt-2 font-mono text-6xl font-semibold text-foreground">
              {t("monthlyPrice")}
              <span className="text-xl text-muted">/M</span>
            </p>
            <p className="mt-2 text-sm text-faint">{t("monthlyNote")}</p>
          </div>

          <span
            aria-hidden
            className="text-center font-mono text-3xl text-faint"
          >
            {t("equals")}
          </span>

          <div className="glass glass-hover flex-1 border-primary/30 p-8 text-center shadow-[0_0_64px_-16px_var(--glow-primary)]">
            <p className="text-sm text-muted">{t("resultLabel")}</p>
            <svg
              viewBox="0 0 512 512"
              className="mx-auto mt-3 size-14 text-primary"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                fill="currentColor"
                d="M96 64 H240 C346 64 432 150 432 256 C432 362 346 448 240 448 H96 V64 Z M176 144 V368 H240 C302 368 352 318 352 256 C352 194 302 144 240 144 H176 Z"
              />
              <circle cx="416" cy="112" r="44" fill="currentColor" />
            </svg>
            <p className="mt-3 text-sm text-faint">{t("resultNote")}</p>
          </div>
        </Reveal>

        {/* What's included */}
        <Reveal delay={0.1} className="mx-auto mt-20 max-w-4xl">
          <h3 className="eyebrow mb-8 text-center">{t("includedTitle")}</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {INCLUDED.map(({ key, Icon }) => (
              <li key={key} className="glass glass-hover flex gap-4 p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-medium">{t(`included.${key}.title`)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {t(`included.${key}.desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-muted">{t("term")}</p>
          <div className="mt-8 text-center">
            <Button
              size="lg"
              magnetic
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("cta")}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ITEMS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

export function Faq() {
  const t = useTranslations("faq");

  return (
    <section id="faq" className="section">
      <div className="container-site max-w-3xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <Reveal>
          <Accordion type="single" collapsible className="space-y-4">
            {ITEMS.map((key) => (
              <AccordionItem key={key} value={key}>
                <AccordionTrigger>
                  {t(`items.${key}.question`)}
                </AccordionTrigger>
                <AccordionContent>{t(`items.${key}.answer`)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

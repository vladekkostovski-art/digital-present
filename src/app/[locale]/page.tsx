import { setRequestLocale, getTranslations } from "next-intl/server";
import { Hero } from "@/components/hero/hero";
import { Offer } from "@/components/sections/offer";
import { WhyUs } from "@/components/sections/why-us";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { Process } from "@/components/sections/process";
import { Marketing } from "@/components/sections/marketing";
import { Hosting } from "@/components/sections/hosting";
import { AiSolutions } from "@/components/sections/ai-solutions";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { organizationJsonLd, offerJsonLd, faqJsonLd } from "@/lib/seo";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const faqItems = (["q1", "q2", "q3", "q4", "q5", "q6"] as const).map(
    (k) => ({
      question: tFaq(`items.${k}.question`),
      answer: tFaq(`items.${k}.answer`),
    }),
  );

  const jsonLd = [organizationJsonLd(), offerJsonLd(locale), faqJsonLd(faqItems)];

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Offer />
      <WhyUs />
      <Services />
      <Portfolio />
      <Process />
      <Marketing />
      <Hosting />
      <AiSolutions />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}

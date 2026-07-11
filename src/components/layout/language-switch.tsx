"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitch() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const next = locale === "de" ? "en" : "de";

  return (
    <button
      type="button"
      aria-label={t("switchLang")}
      data-cursor-hover
      onClick={() => router.replace(pathname, { locale: next })}
      className="flex h-10 items-center rounded-full px-3 font-mono text-[13px] uppercase tracking-widest text-muted transition-colors hover:text-foreground"
    >
      {next}
    </button>
  );
}

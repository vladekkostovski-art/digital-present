import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function LegalPage({
  namespace,
}: {
  namespace: "impressum" | "datenschutz" | "agb";
}) {
  const t = useTranslations(`legal.${namespace}`);
  const tLegal = useTranslations("legal");

  return (
    <main id="main" className="section pt-40">
      <div className="container-site max-w-3xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {tLegal("backHome")}
        </Link>
        <h1 className="display text-4xl md:text-5xl">{t("title")}</h1>
        <div className="glass mt-10 p-8 md:p-12">
          <p className="whitespace-pre-line leading-relaxed text-muted">
            {t("body")}
          </p>
        </div>
      </div>
    </main>
  );
}

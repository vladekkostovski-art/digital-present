import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main id="main" className="section flex min-h-svh items-center pt-40">
      <div className="container-site text-center">
        <p className="gradient-text font-mono text-8xl font-semibold">404</p>
        <h1 className="display mt-6 text-3xl">{t("title")}</h1>
        <p className="mt-3 text-muted">{t("desc")}</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-gradient-to-r from-primary to-secondary px-7 text-sm font-medium text-white"
        >
          {t("cta")}
        </Link>
      </div>
    </main>
  );
}

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE, NAV_SECTIONS } from "@/lib/constants";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-glass">
      <div className="container-site py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 512 512"
                className="size-8 text-foreground"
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
              <span className="text-lg font-semibold tracking-tight">
                {SITE.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {t("tagline")}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label={t("nav")}>
            <h2 className="eyebrow mb-4">{t("nav")}</h2>
            <ul className="space-y-2.5">
              {NAV_SECTIONS.map((s) => (
                <li key={s}>
                  <a
                    href={`#${s}`}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {tNav(s)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label={t("legal")}>
            <h2 className="eyebrow mb-4">{t("legal")}</h2>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/impressum"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t("impressum")}
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t("datenschutz")}
                </Link>
              </li>
              <li>
                <Link
                  href="/agb"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t("agb")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="eyebrow mb-4">{t("contact")}</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-foreground"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border-glass pt-8 text-xs text-faint md:flex-row">
          <p>
            © {year} {SITE.name}. {t("rights")}
          </p>
          <p className="font-mono">{SITE.domain}</p>
        </div>
      </div>
    </footer>
  );
}

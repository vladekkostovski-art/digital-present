"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NavLogo } from "./nav-logo";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitch } from "./language-switch";
import { Button } from "@/components/ui/button";
import { NAV_SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const scrollTo = (id: string) => {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // wait for the menu to unmount so scroll isn't locked
    window.setTimeout(() => scrollTo(id), 60);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-white"
      >
        {t("skipToContent")}
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-90 transition-all duration-500",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <div className="container-site">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
              scrolled && "glass",
            )}
          >
            <NavLogo />

            <nav
              aria-label="Hauptnavigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {NAV_SECTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  data-cursor-hover
                  onClick={() => scrollTo(s)}
                  className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  {t(s)}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <LanguageSwitch />
              <Button
                size="sm"
                className="ml-2 hidden md:inline-flex"
                onClick={() => scrollTo("contact")}
              >
                {t("cta")}
              </Button>
              <button
                type="button"
                aria-label={open ? t("closeMenu") : t("openMenu")}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="ml-1 flex size-10 items-center justify-center rounded-full text-foreground lg:hidden"
              >
                {open ? (
                  <X className="size-5" aria-hidden />
                ) : (
                  <Menu className="size-5" aria-hidden />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-80 flex flex-col justify-center bg-bg/80 px-8 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_SECTIONS.map((s, i) => (
                <motion.button
                  key={s}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                  onClick={() => go(s)}
                  className="py-3 text-left text-3xl font-medium tracking-tight text-foreground"
                >
                  {t(s)}
                </motion.button>
              ))}
            </nav>
            <Button size="lg" className="mt-10" onClick={() => go("contact")}>
              {t("cta")}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

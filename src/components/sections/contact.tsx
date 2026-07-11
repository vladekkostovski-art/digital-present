"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, Mail, Phone } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/effects/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PROJECT_TYPES = ["onepage", "corporate", "landing", "other"] as const;
const TIMES = ["morning", "afternoon", "evening", "anytime"] as const;
const STEPS = ["project", "details", "schedule"] as const;

export function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const schema = z.object({
    projectType: z.enum(PROJECT_TYPES, {
      message: t("validation.projectRequired"),
    }),
    name: z.string().min(2, t("validation.nameRequired")),
    email: z.string().email(t("validation.emailInvalid")),
    phone: z.string().optional(),
    company: z.string().optional(),
    message: z.string().optional(),
    preferredTime: z.enum(TIMES).optional(),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { preferredTime: "anytime" },
  });

  const projectType = watch("projectType");
  const preferredTime = watch("preferredTime");

  const next = async () => {
    const valid =
      step === 0
        ? await trigger("projectType")
        : await trigger(["name", "email"]);
    if (valid) setStep((s) => Math.min(s + 1, 2));
  };

  const onSubmit = async (data: FormValues) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const slide = {
    initial: { opacity: 0, x: 32 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -32 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section id="contact" className="section">
      <div
        aria-hidden
        className="aura aura-primary"
        style={{ width: "55vw", height: "55vw", top: "5%", left: "-20%" }}
      />
      <div className="container-site max-w-3xl">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <Reveal>
          <div className="glass p-8 md:p-12">
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center"
              >
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-8" aria-hidden />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">
                  {t("success.title")}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-muted">
                  {t("success.desc")}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Step indicator */}
                <ol className="mb-10 flex items-center gap-3">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex flex-1 flex-col gap-2">
                      <span
                        className={cn(
                          "h-1 rounded-full transition-colors duration-500",
                          i <= step ? "bg-primary" : "bg-border-glass-strong",
                        )}
                      />
                      <span
                        className={cn(
                          "text-xs font-medium uppercase tracking-widest",
                          i <= step ? "text-primary" : "text-faint",
                        )}
                      >
                        {t(`steps.${s}`)}
                      </span>
                    </li>
                  ))}
                </ol>

                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.fieldset key="s0" {...slide}>
                      <legend className="mb-6 text-lg font-medium">
                        {t("projectQuestion")}
                      </legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {PROJECT_TYPES.map((p) => (
                          <button
                            key={p}
                            type="button"
                            data-cursor-hover
                            onClick={() =>
                              setValue("projectType", p, {
                                shouldValidate: true,
                              })
                            }
                            className={cn(
                              "glass rounded-2xl p-5 text-left transition-all duration-300",
                              projectType === p
                                ? "border-primary/60 shadow-[0_0_32px_-8px_var(--glow-primary)]"
                                : "hover:border-border-glass-strong",
                            )}
                            aria-pressed={projectType === p}
                          >
                            <span className="font-medium">
                              {t(`projectTypes.${p}`)}
                            </span>
                          </button>
                        ))}
                      </div>
                      {errors.projectType && (
                        <p role="alert" className="mt-3 text-sm text-accent">
                          {errors.projectType.message}
                        </p>
                      )}
                    </motion.fieldset>
                  )}

                  {step === 1 && (
                    <motion.div key="s1" {...slide} className="space-y-5">
                      <div>
                        <Label htmlFor="name">{t("fields.name")}</Label>
                        <Input
                          id="name"
                          autoComplete="name"
                          aria-invalid={!!errors.name}
                          {...register("name")}
                        />
                        {errors.name && (
                          <p role="alert" className="mt-2 text-sm text-accent">
                            {errors.name.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="email">{t("fields.email")}</Label>
                        <Input
                          id="email"
                          type="email"
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          {...register("email")}
                        />
                        {errors.email && (
                          <p role="alert" className="mt-2 text-sm text-accent">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="phone">{t("fields.phone")}</Label>
                          <Input
                            id="phone"
                            type="tel"
                            autoComplete="tel"
                            {...register("phone")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="company">
                            {t("fields.company")}
                          </Label>
                          <Input
                            id="company"
                            autoComplete="organization"
                            {...register("company")}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" {...slide} className="space-y-6">
                      <fieldset>
                        <legend className="mb-4 text-sm font-medium text-muted">
                          {t("fields.preferredTime")}
                        </legend>
                        <div className="flex flex-wrap gap-2.5">
                          {TIMES.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setValue("preferredTime", time)}
                              aria-pressed={preferredTime === time}
                              className={cn(
                                "rounded-full border px-5 py-2.5 text-sm transition-all duration-300",
                                preferredTime === time
                                  ? "border-primary/60 bg-primary/10 text-foreground"
                                  : "border-border-glass text-muted hover:border-border-glass-strong",
                              )}
                            >
                              {t(`times.${time}`)}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                      <div>
                        <Label htmlFor="message">{t("fields.message")}</Label>
                        <Textarea id="message" {...register("message")} />
                      </div>
                      <p className="text-xs text-faint">{t("privacyNote")}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {status === "error" && (
                  <p role="alert" className="mt-6 text-sm text-accent">
                    {t("error", { email: SITE.email })}
                  </p>
                )}

                {/* Navigation */}
                <div className="mt-10 flex items-center justify-between">
                  {step > 0 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setStep((s) => s - 1)}
                    >
                      <ArrowLeft className="size-4" aria-hidden />
                      {t("back")}
                    </Button>
                  ) : (
                    <span />
                  )}
                  {step < 2 ? (
                    <Button type="button" onClick={next}>
                      {t("next")}
                      <ArrowRight className="size-4" aria-hidden />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      magnetic
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2
                            className="size-4 animate-spin"
                            aria-hidden
                          />
                          {t("sending")}
                        </>
                      ) : (
                        t("submit")
                      )}
                    </Button>
                  )}
                </div>
              </form>
            )}
          </div>
        </Reveal>

        {/* Direct contact */}
        <Reveal delay={0.1}>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
            <span>{t("direct")}</span>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="size-4 text-primary" aria-hidden />
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Phone className="size-4 text-primary" aria-hidden />
              {SITE.phone}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

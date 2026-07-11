import { Reveal } from "@/components/effects/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

/** Shared section header — eyebrow, display title, optional subtitle. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-16 max-w-3xl md:mb-20",
        align === "center" ? "mx-auto text-center" : "text-left",
      )}
    >
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="display text-[clamp(2rem,4.5vw,3.75rem)]">{title}</h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-muted">{subtitle}</p>
      )}
    </Reveal>
  );
}

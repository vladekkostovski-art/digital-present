import { cn } from "@/lib/utils";

interface DeviceMockupProps {
  hue: [string, string];
  name: string;
  industry: string;
  className?: string;
}

/**
 * Pure-CSS premium device mockup — a stylized browser window with an
 * abstract, industry-tinted interface. No image assets required, so
 * demo screens ship crisp at every resolution and theme.
 */
export function DeviceMockup({
  hue,
  name,
  industry,
  className,
}: DeviceMockupProps) {
  const [c1, c2] = hue;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border-glass bg-bg-elevated shadow-2xl",
        className,
      )}
      aria-hidden
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-border-glass px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400/60" />
        <span className="size-2.5 rounded-full bg-yellow-400/60" />
        <span className="size-2.5 rounded-full bg-green-400/60" />
        <span className="ml-3 flex-1 truncate rounded-md bg-surface-glass px-3 py-1 font-mono text-[10px] text-faint">
          {name.toLowerCase().replace(/\s/g, "")}.de
        </span>
      </div>

      {/* Abstract site content */}
      <div className="relative aspect-[4/3] p-5">
        {/* hero band */}
        <div
          className="h-2/5 rounded-xl"
          style={{
            background: `linear-gradient(120deg, ${c1}, ${c2})`,
          }}
        />
        {/* site name overlay */}
        <div className="absolute left-9 top-10 text-white drop-shadow">
          <p className="text-[9px] font-medium uppercase tracking-[0.2em] opacity-80">
            {industry}
          </p>
          <p className="mt-1 text-sm font-semibold">{name}</p>
        </div>
        {/* content skeleton */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2">
              <div
                className="h-10 rounded-lg opacity-25"
                style={{ background: c1 }}
              />
              <div className="h-1.5 w-4/5 rounded bg-faint/30" />
              <div className="h-1.5 w-3/5 rounded bg-faint/20" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <div
            className="h-6 w-20 rounded-full"
            style={{ background: c2 }}
          />
          <div className="h-6 w-16 rounded-full border border-faint/30" />
        </div>
      </div>
    </div>
  );
}

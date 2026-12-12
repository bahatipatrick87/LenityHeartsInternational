import type { Stat } from "@/content/programs";
import { cn } from "@/lib/utils";

const tones = { secondary: "text-secondary", accent: "text-accent", primary: "text-primary", light: "text-white" };

export function StatRow({
  stats,
  tone = "secondary",
  title,
  className,
}: {
  stats: Stat[];
  tone?: keyof typeof tones;
  title?: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border bg-card p-8 md:p-10", className)}>
      {title && <h3 className="mb-8 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">{title}</h3>}
      <dl className="grid gap-8 sm:grid-cols-3 sm:divide-x sm:divide-border">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 sm:px-6 sm:first:pl-0">
            <dt className="text-sm font-medium text-muted-foreground">{s.label}</dt>
            <dd className={cn("order-first font-display text-5xl font-medium tracking-tight", tones[tone])}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

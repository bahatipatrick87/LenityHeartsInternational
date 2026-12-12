import type { Feature } from "@/content/programs";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tones = {
  primary: { icon: "bg-primary-soft text-primary", hover: "hover:border-primary/30" },
  secondary: { icon: "bg-secondary-soft text-secondary", hover: "hover:border-secondary/40" },
  accent: { icon: "bg-accent-soft text-accent", hover: "hover:border-accent/40" },
  mhasi: { icon: "bg-mhasi-soft text-mhasi", hover: "hover:border-mhasi/40" },
};

export type Tone = keyof typeof tones;

export function FeatureCard({ feature, tone = "secondary", index }: { feature: Feature; tone?: Tone; index?: number }) {
  const Icon = feature.icon;
  return (
    <Card
      className={cn(
        "group h-full p-5 transition-all sm:p-7 duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_hsl(214_60%_20%/0.35)]",
        tones[tone].hover,
      )}
    >
      {/* Phones: icon beside the text to keep long lists compact. Larger screens: icon above. */}
      <div className="flex gap-4 sm:block">
        <div className="flex shrink-0 items-start justify-between">
          <span className={cn("grid size-11 place-items-center rounded-xl sm:size-12", tones[tone].icon)}>
            <Icon className="size-5 sm:size-6" aria-hidden="true" />
          </span>
          {index !== undefined && (
            <span className="hidden font-display text-sm text-muted-foreground/70 sm:inline">{String(index + 1).padStart(2, "0")}</span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="font-sans text-base font-semibold tracking-normal text-foreground sm:mt-6 sm:text-lg">{feature.title}</h3>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground sm:mt-2 sm:text-base">{feature.description}</p>
        </div>
      </div>
    </Card>
  );
}

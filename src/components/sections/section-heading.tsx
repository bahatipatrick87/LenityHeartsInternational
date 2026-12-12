import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "primary" | "secondary" | "accent" | "mhasi";
  as?: "h2" | "h3";
  className?: string;
};

const toneClass = {
  primary: "text-secondary",
  secondary: "text-secondary",
  accent: "text-accent",
  mhasi: "text-mhasi",
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "primary",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-4 text-sm font-semibold uppercase tracking-[0.2em]", toneClass[tone])}>{eyebrow}</p>
      )}
      <Tag className="text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">{title}</Tag>
      {description && <div className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</div>}
    </div>
  );
}

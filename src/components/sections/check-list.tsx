import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckList({
  items,
  className,
  iconClassName = "text-secondary",
}: {
  items: React.ReactNode[];
  className?: string;
  iconClassName?: string;
}) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-foreground/85">
          <CircleCheck className={cn("mt-0.5 size-5 shrink-0", iconClassName)} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-xl border bg-card text-card-foreground shadow-[0_1px_2px_hsl(214_50%_20%/0.04)]", className)}
      {...props}
    />
  );
}

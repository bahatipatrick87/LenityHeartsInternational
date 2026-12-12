"use client";

import * as React from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;

export function DialogContent({
  className,
  children,
  side,
  ...props
}: React.ComponentProps<typeof D.Content> & { side?: "right" }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-[hsl(216_50%_5%/0.75)] backdrop-blur-sm data-[state=open]:animate-[fade-up_0.2s_ease-out]" />
      <D.Content
        className={cn(
          "fixed z-50 bg-background shadow-2xl outline-none",
          side === "right"
            ? "inset-y-0 right-0 h-full w-[85vw] max-w-sm border-l data-[state=open]:animate-[fade-up_0.25s_ease-out]"
            : "left-1/2 top-1/2 w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl data-[state=open]:animate-scale-in",
          className,
        )}
        {...props}
      >
        {children}
        <D.Close
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-background/80 text-foreground backdrop-blur transition hover:bg-muted"
          aria-label="Close"
        >
          <X className="size-5" />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}

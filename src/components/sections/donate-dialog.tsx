"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DonationBox } from "./donation-box";

/** Header "Donate" button: opens the donation box over the current page. */
export function DonateDialogButton({ className }: { className?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="accent" className={className}>
          <Heart className="fill-current" /> Donate
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] max-w-2xl overflow-y-auto bg-transparent shadow-none">
        <DialogTitle className="sr-only">Make a donation</DialogTitle>
        <DialogDescription className="sr-only">
          Choose an amount in US dollars and how you would like to pay to Lenity Hearts Organisation.
        </DialogDescription>
        <DonationBox showImpact />
        <p className="mt-3 text-center text-sm">
          <Link href="/donate" className="inline-flex items-center gap-1 text-white/85 hover:text-white">
            Open the full donation page <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
      </DialogContent>
    </Dialog>
  );
}

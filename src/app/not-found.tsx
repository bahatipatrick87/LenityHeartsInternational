import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/content/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section-y flex min-h-[calc(100dvh-7rem)] items-center">
      <div className="container-page w-full max-w-2xl text-center">
        <p className="font-display text-8xl font-medium text-secondary">404</p>
        <h1 className="mt-6 text-4xl font-medium text-primary">We couldn&apos;t find that page</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The page may have moved, or the link may be mistyped. Here are some places to continue:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {mainNav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block rounded-full border px-4 py-2 text-sm font-medium hover:bg-muted">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild className="mt-10">
          <Link href="/">
            <ArrowLeft /> Back to home
          </Link>
        </Button>
      </div>
    </section>
  );
}

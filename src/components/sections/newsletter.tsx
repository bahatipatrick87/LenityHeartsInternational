"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { mailto, site } from "@/content/site";

export function Newsletter() {
  const [key, setKey] = useState(0);

  return (
    <section className="border-y bg-muted">
      <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
            <Mail className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-3xl font-medium text-primary">Stay close to the work</h2>
            <p className="mt-2 text-muted-foreground">
              Stories, programme updates and ways to help — from our communities to your inbox.
            </p>
          </div>
        </div>

        <form
          key={key}
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
            const first = data.firstName.trim();
            window.location.href = mailto(
              "Newsletter Subscription",
              `Hello ${site.name} team,\n\nPlease subscribe me to your newsletter.\n\nFirst Name: ${first}\nLast Name: ${data.lastName.trim()}\nEmail: ${data.email.trim()}\n\nThank you!`,
            );
            toast.success(`Thank you, ${first}!`, {
              description: "Your email app has opened — press send to complete your subscription.",
            });
            setKey((k) => k + 1);
          }}
        >
          <Input name="firstName" placeholder="First name" aria-label="First name" autoComplete="given-name" required maxLength={100} />
          <Input name="lastName" placeholder="Last name" aria-label="Last name" autoComplete="family-name" required maxLength={100} />
          <Input
            name="email"
            type="email"
            placeholder="Email address"
            aria-label="Email address"
            autoComplete="email"
            required
            maxLength={255}
          />
          <Button type="submit" variant="accent" className="h-11">
            Subscribe
          </Button>
          <p className="text-xs text-muted-foreground sm:col-span-2">We respect your privacy. Unsubscribe at any time.</p>
        </form>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { seeApproach, seeAreas, seeBeneficiaries, seeOutcomes, seeSkills, seeStages } from "@/content/programs";
import { mailto, site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckList } from "./check-list";
import { FeatureCard } from "./feature-card";

export function SeeProgram() {
  return (
    <section id="see" className="section-y scroll-mt-20">
      <div className="container-page space-y-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Economic empowerment programme
          </span>
          <h2 className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">
            SEE — Skills for Economic Empowerment
          </h2>
          <p className="mt-4 font-display text-xl italic text-secondary">Learn. Apply. Earn. Thrive.</p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            Through SEE, LHO equips youth and other economically vulnerable community members with practical,
            market-relevant skills and supports them to turn those skills into sustainable livelihoods and
            income-generating opportunities.
          </p>
          <blockquote className="mt-8 rounded-r-xl border-l-4 border-secondary bg-muted p-6 text-left text-lg italic leading-relaxed text-foreground/85">
            SEE goes beyond skills training. It creates a pathway from learning practical skills to applying them,
            generating income, and building greater economic self-reliance.
          </blockquote>
        </div>

        <div>
          <h3 className="text-center text-2xl font-medium text-primary md:text-3xl">The SEE Transformation Model</h3>
          <ol className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {seeStages.map((stage, i) => (
              <li key={stage.title} className="relative">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Step {i + 1}</p>
                <FeatureCard feature={stage} />
                {i < seeStages.length - 1 && (
                  <ArrowRight
                    className="absolute -right-4 top-1/2 z-10 hidden size-5 text-secondary lg:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-8">
            <h3 className="text-2xl font-medium text-primary">Key Project Areas</h3>
            <CheckList items={seeAreas} className="mt-6" />
            <p className="mt-8 text-sm font-medium text-muted-foreground">Potential and expanding skill areas include:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {seeSkills.map((s) => (
                <li key={s} className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-foreground/80">
                  {s}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-8">
            <h3 className="text-2xl font-medium text-primary">Who SEE Supports</h3>
            <ul className="mt-6 space-y-4">
              {seeBeneficiaries.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-foreground/85">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary-soft text-secondary">
                    <Users className="size-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1">{b}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div>
          <h3 className="text-center text-2xl font-medium text-primary md:text-3xl">How the Initiative Works</h3>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {seeApproach.map((a) => (
              <FeatureCard key={a.title} feature={a} tone="primary" />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-secondary/25 bg-secondary-soft/60 p-8 md:p-10">
          <h3 className="text-2xl font-medium text-secondary">Expected Impact</h3>
          <CheckList items={seeOutcomes} className="mt-6 grid gap-3 space-y-0 sm:grid-cols-2" />
        </div>

        <div className="ink-glow rounded-[2rem] px-6 py-14 text-center text-ink-foreground md:px-12">
          <h3 className="text-3xl font-medium md:text-4xl">Help Us Build Pathways to Self-Reliance</h3>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Trainers, mentors, businesses and institutions can all play a part in SEE.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="secondary" size="lg">
              <a href={mailto("Partnering with SEE")}>Partner With Us</a>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="/get-involved">Get Involved</Link>
            </Button>
          </div>
          <p className="mt-8 font-display text-lg italic text-white/70">{site.motto}</p>
        </div>
      </div>
    </section>
  );
}

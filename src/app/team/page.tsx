import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Landmark, Mail, ShieldCheck, UsersRound, Wallet } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Avatar } from "@/components/sections/avatar";
import { CheckList } from "@/components/sections/check-list";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { LinkedInIcon } from "@/components/ui/icons";
import { leaders } from "@/content/team";
import {
  executiveCommittee,
  executiveCommitteeFacts,
  financialControls,
  generalAssembly,
  safeguarding,
} from "@/content/governance";
import { mailto, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Team & Governance",
  description:
    "Meet the Lenity Hearts Organisation leaders, and see how LHO is governed: General Assembly, Executive Committee, financial controls and safeguarding.",
  alternates: { canonical: "/team" },
  openGraph: { url: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        breadcrumb="Team"
        eyebrow="Our people"
        title="Meet the people driving positive change"
        description="Our co-founders combine expertise, passion and commitment, and are accountable to our members under a written constitution."
      >
        <Button asChild variant="outline-light">
          <a href="#governance">
            How we are governed <ArrowDown />
          </a>
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Leadership"
            title="Co-founders & leadership team"
            description="Our dedicated team combines expertise, passion, and commitment to drive our mission forward."
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {leaders.map((m) => (
              <li key={m.name}>
                <article className="flex h-full flex-col rounded-2xl border bg-card p-6 sm:p-7 md:p-9">
                  <div className="flex flex-col items-start gap-4 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-5">
                    <Avatar name={m.name} photo={m.photo} className="size-24 shrink-0 text-2xl sm:size-28" sizes="112px" />
                    <div className="min-w-0">
                      <h3 className="text-2xl font-medium text-foreground">{m.name}</h3>
                      <p className="mt-1 font-semibold text-secondary">{m.role}</p>
                    </div>
                  </div>
                  {m.bio ? <p className="mt-6 flex-1 leading-relaxed text-foreground/80">{m.bio}</p> : <div className="flex-1" />}
                  <div className="mt-6 flex flex-wrap gap-2 border-t pt-6">
                    <a
                      href={m.email ? `mailto:${m.email}` : mailto(`For the attention of ${m.name}`)}
                      className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
                    >
                      <Mail className="size-4" aria-hidden="true" /> Email
                    </a>
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
                      >
                        <LinkedInIcon className="size-4" /> LinkedIn
                        <span className="sr-only">profile of {m.name} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Governance (constitution, Articles 4, 5, 10 and 15) */}
      <section id="governance" className="section-y scroll-mt-24 bg-muted">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Governance & accountability"
            title="How we are governed"
            description="LHO is run by its members under a written constitution, with clear roles, regular meetings and firm financial controls."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <article className="flex flex-col rounded-2xl border bg-card p-7 md:p-8">
              <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
                <Landmark className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-medium text-primary">General Assembly</h3>
              <CheckList items={generalAssembly} className="mt-5 space-y-3 text-[0.95rem]" />
            </article>
            <article className="flex flex-col rounded-2xl border bg-card p-7 md:p-8">
              <span className="grid size-12 place-items-center rounded-xl bg-secondary-soft text-secondary">
                <UsersRound className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-medium text-primary">Executive Committee</h3>
              <CheckList items={executiveCommitteeFacts} className="mt-5 space-y-3 text-[0.95rem]" />
              <dl className="mt-6 divide-y rounded-xl border text-sm">
                {executiveCommittee.map((m) => (
                  <div key={m.role} className="flex flex-col gap-0.5 px-4 py-3">
                    <dt className="text-muted-foreground">{m.role}</dt>
                    <dd className="font-semibold text-foreground">{m.name}</dd>
                  </div>
                ))}
              </dl>
            </article>
            <article className="flex flex-col rounded-2xl border bg-card p-7 md:p-8">
              <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
                <Wallet className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-medium text-primary">Financial accountability</h3>
              <CheckList items={financialControls} className="mt-5 space-y-3 text-[0.95rem]" />
            </article>
          </div>
        </div>
      </section>

      {/* Safeguarding (constitution, Article 13) */}
      <section id="safeguarding" className="section-y scroll-mt-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Safeguarding"
              title="Keeping people safe"
              description="We are committed to a safe environment for everyone we work with, especially children, young people and vulnerable people."
            />
            <div className="mt-8 rounded-2xl bg-primary p-7 text-primary-foreground">
              <p className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="size-5" aria-hidden="true" /> Report a concern
              </p>
              <p className="mt-2 text-sm leading-relaxed opacity-85">
                If you are worried about the safety or treatment of anyone involved in our work, tell us. Every report is
                handled confidentially and acted on.
              </p>
              <Button asChild variant="light" className="mt-5">
                <a href={mailto("Safeguarding concern (confidential)")}>
                  <Mail /> Report confidentially
                </a>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-7 md:p-10">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Our commitments</h3>
            <CheckList items={safeguarding} className="mt-5 space-y-4" />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Membership"
        title="Become a Member"
        description="Join Lenity Hearts Organisation as a member and be part of a community dedicated to empowering lives through education, environmental conservation, and sustainable development."
      >
        <Button asChild variant="secondary" size="lg">
          <a href={site.forms.membership} target="_blank" rel="noopener noreferrer">
            Apply for Membership <ArrowUpRight />
          </a>
        </Button>
        <Button asChild variant="outline-light" size="lg">
          <a href={`mailto:${site.email}`}>Ask a question</a>
        </Button>
      </CtaBand>
    </>
  );
}

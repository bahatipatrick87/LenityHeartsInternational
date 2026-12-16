import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { FeatureCard } from "@/components/sections/feature-card";
import { StatRow } from "@/components/sections/stat-row";
import { MhasiUpdates } from "@/components/sections/mhasi-updates";
import { SeeProgram } from "@/components/sections/see-program";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { communityAreas, heiFeatures, heiStats, menstrualHealthFeatures, menstrualHealthStats } from "@/content/programs";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";
import heiTreePlanting from "@/assets/hei-tree-planting.jpg";
import mhasiGirls from "@/assets/mhasi-girls.jpg";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Lenity Hearts Organisation's programmes in Uganda: Hearts for the Earth Initiative (HEI), menstrual health and MHASI 2026, and Skills for Economic Empowerment (SEE), across eight areas of community work from health and education to livelihoods.",
  alternates: { canonical: "/programmes" },
  openGraph: { url: "/programmes" },
};

const jump = [
  { href: "#focus", label: "Areas of focus" },
  { href: "#hei", label: "Hearts for the Earth" },
  { href: "#menstrual-health", label: "Menstrual Health" },
  { href: "#mhasi-updates", label: "MHASI 2026 Updates" },
  { href: "#see", label: "SEE" },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Programmes"
        eyebrow="What we do"
        title="Our programmes"
        description="Practical support shaped with local people, delivered through programmes that create lasting change, from fruit trees in schools to menstrual health and skills for livelihoods."
        image={{ src: heiTreePlanting, alt: "Students planting a fruit tree through the Hearts for the Earth Initiative" }}
      />

      <nav aria-label="Programmes on this page" className="sticky top-18 z-30 border-b bg-background/90 backdrop-blur-lg">
        <ul className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {jump.map((j) => (
            <li key={j.href}>
              <a
                href={j.href}
                className="block whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium text-foreground/80 transition hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
              >
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Areas of focus */}
      <section id="focus" className="section-y scroll-mt-32">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Areas of focus"
            title="Where we work with communities"
            description="Our community work focuses on practical areas that strengthen wellbeing, participation and self-reliance, while growing responsibly in response to local needs."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {communityAreas.map((area, i) => (
              <FeatureCard key={area.title} feature={area} index={i} />
            ))}
          </div>
          <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-primary-soft p-6 text-center md:flex-row md:justify-between md:text-left">
            <p className="font-display text-xl text-primary">Our work in these areas runs through three programmes:</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {jump.slice(1).filter((j) => j.href !== "#mhasi-updates").map((j) => (
                <li key={j.href}>
                  <a
                    href={j.href}
                    className="inline-flex items-center gap-1 rounded-full bg-background px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    {j.label} <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HEI */}
      <section id="hei" className="section-y scroll-mt-32">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <Image
                src={treePlantingChildren}
                alt="Children planting trees through Hearts for the Earth Initiative"
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-[4/3.6] w-full rounded-[1.75rem] object-cover shadow-xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block rounded-full bg-secondary-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                Flagship programme
              </span>
              <h2 className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">
                Hearts for the Earth Initiative (HEI)
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
                <p>
                  HEI is our flagship fruit-tree planting programme, launched to tackle the dual challenges of malnutrition and
                  climate change in schools across Uganda. Through HEI, we plant fruit-bearing trees in schools, providing
                  sustainable nutrition sources while simultaneously combating environmental degradation.
                </p>
                <p>
                  This youth-led, community-driven initiative empowers students with hands-on environmental education and
                  leadership training. By engaging students directly in the planting and maintenance process, we cultivate
                  the next generation of environmental stewards.
                </p>
              </div>
              <Button asChild variant="secondary" className="mt-8">
                <Link href="/get-involved#partner">
                  Bring HEI to your school <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {heiFeatures.map((f) => (
              <FeatureCard key={f.title} feature={f} />
            ))}
          </div>
          <StatRow stats={heiStats} title="Programme impact" className="mt-8" />
        </div>
      </section>

      {/* Menstrual health */}
      <section id="menstrual-health" className="section-y scroll-mt-32 bg-muted">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-accent-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Empowerment programme
              </span>
              <h2 className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">
                Menstrual Health Initiative
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
                <p>
                  Recognising that lack of access to menstrual hygiene products is a significant barrier to girls&apos;
                  education, our Menstrual Health Initiative provides sanitary pads and comprehensive health education to
                  girls in vulnerable communities.
                </p>
                <p>
                  This programme ensures that girls can attend school with dignity and confidence during their menstrual
                  periods, preventing school absenteeism and supporting their educational journey. We combine product
                  distribution with health education to break stigmas and promote proper menstrual hygiene management.
                </p>
              </div>
              <Button asChild variant="mhasi" className="mt-8">
                <a href="#mhasi-updates">
                  View MHASI 2026 Updates <ArrowRight />
                </a>
              </Button>
            </div>
            <Image
              src={mhasiGirls}
              alt="Girls receiving sanitary pads through the Menstrual Health Initiative"
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3.2] w-full rounded-[1.75rem] object-cover shadow-xl"
            />
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {menstrualHealthFeatures.map((f) => (
              <FeatureCard key={f.title} feature={f} tone="accent" />
            ))}
          </div>
          <StatRow stats={menstrualHealthStats} tone="accent" title="Programme impact" className="mt-8" />

          <div className="mt-24">
            <MhasiUpdates />
          </div>
        </div>
      </section>

      <SeeProgram />
    </>
  );
}

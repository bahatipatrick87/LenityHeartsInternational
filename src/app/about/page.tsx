import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeatureCard } from "@/components/sections/feature-card";
import { CheckList } from "@/components/sections/check-list";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { coreValues, objectives } from "@/content/governance";
import { site } from "@/content/site";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";
import jessyTreePlanting from "@/assets/jessy-tree-planting.jpg";

export const metadata: Metadata = {
  title: "About Us — Growing From the Community",
  description:
    "Who Lenity Hearts Organisation is: a community-based organisation in Luweero District, Uganda. Our vision, mission, core values and objectives.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="About LHO"
        title="Growing From the Community"
        description="Meaningful and sustainable change starts within communities, with local people actively involved in identifying challenges, developing solutions and creating lasting impact."
        image={{ src: treePlantingChildren, alt: "Children taking part in a school tree-planting activity" }}
      />

      {/* Story */}
      <section id="who-we-are" className="section-y scroll-mt-24">
        <div className="container-page grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Image
              src={jessyTreePlanting}
              alt="LHO's Executive Director planting a tree in the community"
              placeholder="blur"
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -right-4 max-w-[15rem] rounded-2xl bg-secondary p-5 text-secondary-foreground shadow-xl sm:-right-8">
              <p className="font-display text-lg italic leading-snug">{site.motto}</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Who we are" title="A community-focused organisation" />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/85">
              <p className="font-display text-2xl leading-snug text-primary">
                Lenity Hearts Organisation is a community-based organisation rooted in {site.base.short}, working with
                communities to create practical solutions to social and economic challenges.
              </p>
              <p>
                Our approach is rooted in the belief that communities understand their challenges and should be actively
                involved in shaping the solutions. We therefore focus on community engagement, empowerment, education,
                health awareness, livelihoods and other practical initiatives that respond to local needs.
              </p>
              <p>
                Rather than pursuing growth for its own sake, we are building LHO from the community level—strengthening
                our foundation, learning from the people we serve, and developing programmes that can grow sustainably
                over time.
              </p>
              <p>
                Today, LHO is working to build stronger, healthier, more educated and economically empowered communities
                through collaboration, participation and locally driven solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section id="vision" className="section-y scroll-mt-24 bg-muted">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border bg-card p-8 md:p-12">
            <span className="grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary">
              <Eye className="size-7" aria-hidden="true" />
            </span>
            <h2 className="mt-8 text-3xl font-medium text-primary">Our Vision</h2>
            <p className="mt-4 text-xl leading-relaxed text-foreground/85">
              A healthy, educated, economically empowered and self-reliant generation of young people and communities.
            </p>
          </article>
          <article className="rounded-2xl bg-secondary p-8 text-secondary-foreground md:p-12">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/15">
              <Target className="size-7" aria-hidden="true" />
            </span>
            <h2 className="mt-8 text-3xl font-medium">Our Mission</h2>
            <p className="mt-4 text-xl leading-relaxed opacity-90">
              To empower youth and vulnerable community members through improved access to health and education, economic
              opportunities, sustainable agriculture and poultry development for resilient and prosperous communities.
            </p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="What we stand for"
            title="Our Core Values"
            description="These principles shape how we listen, collaborate and act with communities."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v) => (
              <FeatureCard key={v.title} feature={v} tone="primary" />
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="section-y bg-muted">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Our objectives"
            title="What Guides Our Work"
            description="The objectives set out in our constitution, rooted in community needs."
          />
          <div className="rounded-2xl border bg-card p-8 md:p-10">
            <CheckList items={objectives} className="space-y-4 text-lg" />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="From the ground up"
        title="We are here. We are working with communities. We are learning, building and growing from the ground up."
      >
        <Button asChild variant="secondary" size="lg">
          <Link href="/programmes">
            See our programmes <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline-light" size="lg">
          <Link href="/team">Meet our team</Link>
        </Button>
      </CtaBand>
    </>
  );
}

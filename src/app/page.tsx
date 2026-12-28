import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CircleCheck,
  Droplets,
  Eye,
  HandHeart,
  Handshake,
  Heart,
  Layers,
  Quote,
  ShieldCheck,
  Sprout,
  Target,
  TreePine,
  Users,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeatureCard } from "@/components/sections/feature-card";
import { ArticleCard } from "@/components/sections/article-card";
import { Newsletter } from "@/components/sections/newsletter";
import { communityAreas, heiStats, menstrualHealthStats, mhasiUpdates } from "@/content/programs";
import { sortedArticles } from "@/content/articles";
import { site } from "@/content/site";
import { amountImpact, donationAmounts, formatUsd } from "@/content/donations";
import heiTreePlanting from "@/assets/hei-tree-planting.jpg";
import mhasiGirls from "@/assets/mhasi-girls.jpg";
import jessyAmericanCenter from "@/assets/jessy-american-center.jpg";
import jessyTreePlanting from "@/assets/jessy-tree-planting.jpg";
import jessyKigali from "@/assets/jessy-kigali-business-show.jpg";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";

const impact = [
  {
    href: "/programmes#hei",
    icon: TreePine,
    title: "Hearts for the Earth Initiative",
    text: "Fruit trees planted in schools, feeding pupils and greening their communities.",
    tone: "text-secondary bg-secondary-soft",
    value: "text-secondary",
    stats: heiStats,
  },
  {
    href: "/programmes#menstrual-health",
    icon: Droplets,
    title: "Menstrual Health Initiative",
    text: "Sanitary products and health education so girls can stay in school with dignity.",
    tone: "text-mhasi bg-mhasi-soft",
    value: "text-mhasi",
    stats: menstrualHealthStats,
  },
];
const latestMhasi = mhasiUpdates[0];

const programmes = [
  {
    href: "/programmes#hei",
    icon: Sprout,
    tag: "Environment & nutrition",
    title: "Hearts for the Earth Initiative",
    text: "Fruit-tree planting in schools that tackles malnutrition and climate change while growing young environmental leaders.",
    image: treePlantingChildren,
    alt: "Children planting trees at school",
    tone: "text-secondary bg-secondary-soft",
    position: "object-center",
  },
  {
    href: "/programmes#menstrual-health",
    icon: Droplets,
    tag: "Health & dignity",
    title: "Menstrual Health & MHASI 2026",
    text: "Sanitary products, education and advocacy so girls can stay in school with dignity and confidence.",
    image: mhasiGirls,
    alt: "Schoolgirls holding sanitary pad packs",
    tone: "text-mhasi bg-mhasi-soft",
    position: "object-center",
  },
  {
    href: "/programmes#see",
    icon: Wrench,
    tag: "Livelihoods",
    title: "Skills for Economic Empowerment",
    text: "A pathway for young people to learn, apply and earn from practical, market-relevant skills.",
    image: jessyAmericanCenter,
    alt: "LHO's Executive Director speaking at a youth event at the American Center Kampala",
    tone: "text-primary bg-primary-soft",
    position: "object-[center_15%]",
  },
];

const ways = [
  { title: "Donate", text: "One-time or monthly. Your donation supports community work in Uganda.", href: "/donate", icon: Heart, tone: "text-accent bg-accent-soft", external: false },
  { title: "Become a volunteer", text: "Tree planting, outreach, mentoring, events or skills-based support.", href: "/get-involved#volunteer", icon: HandHeart, tone: "text-secondary bg-secondary-soft", external: false },
  { title: "Partner with LHO", text: "Bring HEI and menstrual health support to your school, business or institution.", href: "/get-involved#partner", icon: Handshake, tone: "text-primary bg-primary-soft", external: false },
  { title: "Become a member", text: "Join a community dedicated to education, conservation and sustainable development.", href: site.forms.membership, icon: Users, tone: "text-mhasi bg-mhasi-soft", external: true },
];

const reasons = [
  { icon: Users, title: "Community-led", text: "Communities understand their challenges, so they help shape the solutions with us." },
  { icon: Sprout, title: "Practical", text: "We focus on hands-on initiatives that respond to real, local needs." },
  { icon: ShieldCheck, title: "Accountable", text: "A written constitution, an elected Executive Committee and firm financial controls keep our work transparent." },
  { icon: Layers, title: "Growing responsibly", text: "We start where we are, learn from the people we serve and grow sustainably over time." },
];

const mosaic = [
  { src: heiTreePlanting, alt: "HEI tree planting campaign", className: "col-span-2 row-span-2" },
  { src: mhasiGirls, alt: "Girls supported through the MHASI programme", className: "col-span-2" },
  { src: jessyTreePlanting, alt: "Executive Director planting trees in the community", className: "" },
  { src: jessyKigali, alt: "Executive Director at the Kigali Business Show, Rwanda", className: "[&_img]:object-[center_25%]" },
  { src: treePlantingChildren, alt: "Pupils learning by planting trees at school", className: "col-span-2" },
  { src: jessyAmericanCenter, alt: "Executive Director at a youth event at the American Center Kampala", className: "col-span-2 [&_img]:object-[center_20%]" },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="ink-glow relative overflow-hidden text-ink-foreground">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-16 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/85">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-leaf" />
              </span>
              Community-led action in {site.base.short}
            </p>
            <h1 className="mt-7 text-5xl font-medium leading-[1.02] sm:text-6xl xl:text-7xl">
              Building stronger communities, <em className="font-normal text-leaf">together.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              Lenity Hearts Organisation works with communities to create practical solutions, empower people and build
              healthier, educated, economically empowered and self-reliant communities.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="accent">
                <Link href="/donate">
                  <Heart className="fill-current" /> Donate
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/programmes">
                  Explore Our Work <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/get-involved">Get Involved</Link>
              </Button>
            </div>
            <p className="mt-10 font-display text-lg italic text-white/60">{site.motto}</p>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -right-8 -top-8 size-48 rounded-full bg-leaf/25 blur-3xl" aria-hidden="true" />
            <Image
              src={heiTreePlanting}
              alt="Young people planting a fruit tree together through the Hearts for the Earth Initiative"
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 42vw, 90vw"
              className="relative aspect-[4/3.5] w-full rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/10"
            />
            <div className="absolute -bottom-10 -left-10 hidden w-[50%] overflow-hidden rounded-2xl border-4 border-[var(--ink)] shadow-2xl sm:block">
              <Image
                src={mhasiGirls}
                alt="Girls supported through LHO's menstrual health work"
                placeholder="blur"
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <Link
              href="/programmes#mhasi-updates"
              className="group absolute -bottom-6 right-0 flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 text-[hsl(216_33%_13%)] shadow-2xl transition hover:-translate-y-0.5 sm:right-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[hsl(268_60%_96%)] text-[hsl(268_50%_45%)]">
                <Droplets className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs leading-snug">
                <span className="block whitespace-nowrap font-semibold uppercase tracking-wider text-[hsl(268_50%_45%)]">Current campaign</span>
                <span className="whitespace-nowrap font-semibold">MHASI 2026 is underway</span>
              </span>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Who we are */}
      <section className="section-y">
        <div className="container-page grid gap-16 lg:grid-cols-2 lg:items-start">
          <div className="relative mx-auto grid w-full max-w-xl grid-cols-2 gap-4 lg:max-w-none">
            <Image
              src={jessyTreePlanting}
              alt="LHO's Executive Director planting a tree in the community"
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, 45vw"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg"
            />
            <div className="mt-12 space-y-4">
              <Image
                src={treePlantingChildren}
                alt="Pupils taking part in a school tree-planting activity"
                placeholder="blur"
                sizes="(min-width: 1024px) 24vw, 45vw"
                className="aspect-square w-full rounded-2xl object-cover shadow-lg"
              />
              <div className="rounded-2xl bg-secondary p-5 text-secondary-foreground">
                <p className="font-display text-3xl font-medium">{communityAreas.length}</p>
                <p className="text-sm opacity-90">areas of community work, from health to livelihoods</p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Who we are" title="Community First. Sustainable Impact." />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
              <p>
                Real change begins with people and communities. At Lenity Hearts Organisation, we work alongside
                communities to understand local challenges, support locally driven solutions and create opportunities for
                people to thrive.
              </p>
              <p>
                We believe sustainable change starts from within communities, through participation, empowerment,
                collaboration and locally driven action.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border bg-card p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Eye className="size-4" aria-hidden="true" /> Our vision
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  A healthy, educated, economically empowered and self-reliant generation of young people and communities.
                </p>
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-secondary">
                  <Target className="size-4" aria-hidden="true" /> Our mission
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To empower youth and vulnerable community members through improved access to health and education,
                  economic opportunities, sustainable agriculture and poultry development for resilient and prosperous
                  communities.
                </p>
              </div>
            </div>

            <figure className="mt-8 flex items-start gap-4 border-l-4 border-leaf pl-5">
              <Quote className="mt-1 size-6 shrink-0 text-secondary" aria-hidden="true" />
              <div>
                <blockquote className="font-display text-xl italic leading-snug text-primary">
                  When one person rises, a community rises with them.
                </blockquote>
                <figcaption className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
                  <Image
                    src="/images/team/jessy-ssekyewa-kavuma.jpg"
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 rounded-full object-cover object-[center_20%]"
                  />
                  <span>
                    <strong className="font-semibold text-foreground">Ssekyewa Jessy Kavuma</strong> · Co-Founder & Executive
                    Director
                  </span>
                </figcaption>
              </div>
            </figure>

            <Button asChild variant="outline" className="mt-8">
              <Link href="/about">
                Learn more about us <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Focus areas */}
      <section className="section-y bg-muted">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Community impact"
            title="How We Work With Communities"
            description="Our community work focuses on practical areas that strengthen wellbeing, participation and self-reliance, while growing responsibly in response to local needs."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {communityAreas.map((area, i) => (
              <FeatureCard key={area.title} feature={area} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/programmes">
                Explore our programmes <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Programmes */}
      <section className="section-y">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our programmes"
              title="Work that starts with local needs"
              description="Three initiatives, each shaped with the communities they serve."
            />
            <Button asChild variant="outline">
              <Link href="/programmes">
                All our programmes <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {programmes.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 sm:flex-row lg:flex-col hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_hsl(214_60%_20%/0.45)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden sm:aspect-auto sm:min-h-60 sm:w-2/5 sm:shrink-0 lg:aspect-[16/11] lg:min-h-0 lg:w-full">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 40vw, 100vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-105 ${p.position}`}
                  />
                  <span
                    className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${p.tone}`}
                  >
                    <p.icon className="size-3.5" aria-hidden="true" />
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl font-medium leading-snug text-foreground">{p.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Our impact */}
      <section id="impact" className="section-y scroll-mt-24 bg-muted">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Our impact"
            title="Results so far"
            description="What our programmes have achieved so far, together with the schools, families and volunteers we work with."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {impact.map((p) => (
              <article key={p.href} className="flex flex-col rounded-2xl border bg-card p-7 md:p-9">
                <div className="flex items-start gap-4">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${p.tone}`}>
                    <p.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium leading-snug text-foreground">{p.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </div>
                <dl className="mt-8 grid flex-1 grid-cols-3 gap-4 border-t pt-8">
                  {p.stats.map((s) => (
                    <div key={s.label} className="flex flex-col">
                      <dt className="mt-2 text-sm leading-snug text-muted-foreground">{s.label}</dt>
                      <dd className={`order-first font-display text-3xl font-medium leading-none sm:text-4xl md:text-5xl ${p.value}`}>
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={p.href}
                  className="mt-8 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline"
                >
                  See the programme <ArrowRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">: {p.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Campaign spotlight */}
      <section className="section-y">
        <div className="container-page">
          <div className="grid overflow-hidden rounded-[2rem] bg-mhasi-soft lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-72">
              <Image
                src={mhasiGirls}
                alt="Girls supported through LHO's menstrual health work"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 md:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-mhasi px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mhasi-foreground">
                Campaign spotlight
              </span>
              <h2 className="mt-5 text-3xl font-medium leading-tight text-foreground md:text-4xl">
                Menstrual Health Awareness &amp; Support Initiative — MHASI 2026
              </h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="size-4 text-mhasi" aria-hidden="true" />
                Latest update: {latestMhasi.title} · {latestMhasi.date}
              </p>
              <p className="mt-5 leading-relaxed text-foreground/85">{latestMhasi.body[0]}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {latestMhasi.highlights.slice(0, 4).map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm font-medium text-foreground/85">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-mhasi" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="mhasi">
                  <Link href="/programmes#mhasi-updates">
                    Follow the campaign <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/donate">
                    <Heart /> Support girls&apos; dignity
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Why LHO */}
      <section className="section-y bg-muted">
        <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative">
            <Image
              src={jessyAmericanCenter}
              alt="LHO's Executive Director speaking at a youth event at the American Center Kampala"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/4.2] w-full rounded-[2rem] object-cover object-[center_25%] shadow-xl sm:aspect-[16/10] lg:aspect-[4/4.2]"
            />
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-card p-5 shadow-xl sm:left-auto sm:max-w-xs">
              <p className="font-display text-lg italic text-primary">{site.motto}</p>
              <p className="mt-1 text-sm text-muted-foreground">The belief behind everything we do.</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Why Lenity Hearts"
              title="Change that grows from the community"
              description="We are building LHO from the community level — strengthening our foundation, learning from the people we serve and developing programmes that last."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {reasons.map((r) => (
                <li key={r.title} className="rounded-2xl border bg-card p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-secondary-soft text-secondary">
                    <r.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-sans text-lg font-semibold tracking-normal text-foreground">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Next chapter */}
      <section className="ink-glow text-ink-foreground">
        <div className="container-page grid gap-10 py-20 md:grid-cols-[auto_1fr] md:items-center md:py-24">
          <p className="font-display text-7xl leading-none text-leaf md:text-9xl" aria-hidden="true">
            “
          </p>
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">Our next chapter</p>
            <h2 className="mt-4 text-3xl font-medium sm:text-4xl">Building from the community level</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80 md:text-xl">
              LHO is building its future from the community level. Our approach is simple: start where we are, listen to
              communities, work with the resources available, create meaningful impact, learn, and grow responsibly.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Moments + stories */}
      <section className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-end justify-between gap-6">
              <SectionHeading eyebrow="From the field" title="Moments of impact" />
              <Link
                href="/stories#gallery"
                className="hidden items-center gap-1.5 py-2 text-sm font-semibold text-primary hover:underline sm:inline-flex"
              >
                Full gallery <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-10 grid auto-rows-[9rem] grid-cols-4 gap-3 sm:auto-rows-[11rem]">
              {mosaic.map((m) => (
                <li key={m.alt} className={`relative overflow-hidden rounded-2xl ${m.className}`}>
                  <Link href="/stories#gallery" className="group relative block size-full">
                    <Image
                      src={m.src}
                      alt={m.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 28vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-end justify-between gap-6">
              <SectionHeading eyebrow="Stories & updates" title="Latest news" />
              <Link href="/stories#articles" className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-primary hover:underline">
                All stories <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-5">
              {sortedArticles.slice(0, 2).map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Donate */}
      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-[hsl(13_74%_42%)] text-white">
            <div
              className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-white/10"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-95">Make a difference today</p>
                <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
                  Your donation lifts a whole community.
                </h2>
                <p className="mt-4 max-w-lg text-white/95">
                  Pick an amount in US dollars and pay securely by card, Mobile Money or bank transfer.
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                <p className="text-sm">One-time or monthly. Your donation supports community work in Uganda.</p>
                <Button asChild variant="light" size="lg" className="w-full">
                  <Link href="/donate">
                    <Heart className="fill-current" /> Donate now
                  </Link>
                </Button>
                <Button asChild variant="outline-light" size="lg" className="w-full">
                  <Link href="/get-involved">Other ways to help</Link>
                </Button>
              </div>
            </div>
            <ul className="relative grid grid-cols-3 gap-2 px-6 pb-6 sm:gap-3 sm:px-8 sm:pb-8 md:px-14 md:pb-14">
              {donationAmounts.map((value) => (
                <li key={value}>
                  <Link
                    href={`/donate?amount=${value}`}
                    className="group flex h-full flex-col items-center rounded-2xl bg-white p-3 text-center text-[hsl(216_33%_13%)] transition hover:-translate-y-1 hover:shadow-xl sm:items-start sm:p-5 sm:text-left"
                  >
                    <span className="font-display text-2xl font-medium text-[hsl(13_74%_42%)] sm:text-3xl">{formatUsd(value)}</span>
                    <span className="mt-2 hidden flex-1 text-sm text-[hsl(215_14%_38%)] sm:block">
                      {amountImpact[value] ? `${amountImpact[value][0].toUpperCase()}${amountImpact[value].slice(1)}` : "Goes where it is needed most"}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[hsl(214_72%_24%)] sm:mt-4 sm:text-sm">
                      Donate <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Get involved */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Get involved"
              title="Lift Communities With Us"
              description="Volunteer, partner or support community-led action that responds to real needs."
            />
            <Button asChild variant="outline" className="mt-8">
              <Link href="/contact">
                Ask us a question <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
            {ways.map((w) => {
              const content = (
                <>
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${w.tone}`}>
                    <w.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold text-foreground">{w.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{w.text}</span>
                  </span>
                  {w.external ? (
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition group-hover:text-primary" aria-hidden="true" />
                  ) : (
                    <ArrowRight
                      className="size-5 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  )}
                </>
              );
              const cls = "group flex items-center gap-5 p-6 transition-colors hover:bg-muted";
              return (
                <li key={w.title}>
                  {w.external ? (
                    <a href={w.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {content}
                    </a>
                  ) : (
                    <Link href={w.href} className={cls}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, HandHeart, Handshake, Heart, School } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { CheckList } from "@/components/sections/check-list";
import { ContactDetails } from "@/components/sections/contact-details";
import { DonationBox } from "@/components/sections/donation-box";
import { Button } from "@/components/ui/button";
import { partnerTypes } from "@/content/governance";
import { mailto, site } from "@/content/site";
import jessyAmericanCenter from "@/assets/jessy-american-center.jpg";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";

export const metadata: Metadata = {
  title: "Get Involved — Volunteer, Partner or Donate",
  description:
    "Volunteer, partner, or support Lenity Hearts Organisation as we work alongside communities on practical, locally driven solutions.",
  alternates: { canonical: "/get-involved" },
  openGraph: { url: "/get-involved" },
};

const partnershipEmail = mailto(
  "School Partnership Inquiry",
  `Hello ${site.name},\n\nI am interested in learning more about partnering with your organisation.\n\nSchool Name: \nLocation: \nContact Person: \n\nPlease share more information about your school partnership programmes.\n\nThank you!`,
);

const paths = [
  { href: "#volunteer", icon: HandHeart, title: "Volunteer", text: "Give time and skills", tone: "bg-secondary-soft text-secondary" },
  { href: "#partner", icon: School, title: "Partner", text: "Bring programmes to your school", tone: "bg-primary-soft text-primary" },
  { href: "#donate", icon: Heart, title: "Donate", text: "Fund community-led action", tone: "bg-accent-soft text-accent" },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        breadcrumb="Get Involved"
        eyebrow="Get involved"
        title="Work alongside us"
        description="Support practical, community-led action — as a volunteer, a partner school or organisation, or a donor."
      />

      <div className="relative z-10 -mt-10">
        <ul className="container-page grid gap-4 sm:grid-cols-3">
          {paths.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                className="group flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-[0_18px_40px_-24px_hsl(214_60%_20%/0.45)] transition hover:-translate-y-0.5"
              >
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${p.tone}`}>
                  <p.icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-foreground">{p.title}</span>
                  <span className="text-sm text-muted-foreground">{p.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Volunteer */}
      <section id="volunteer" className="section-y scroll-mt-20">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-secondary-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              Volunteer
            </span>
            <h2 className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">
              Lend your time and skills
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">
              Join our volunteers in supporting work shaped by community needs. Whether you&apos;re a student,
              professional or community advocate, your time and skills can strengthen local action.
            </p>
            <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Volunteer opportunities
            </h3>
            <CheckList
              className="mt-4"
              items={[
                <><strong>Field Programmes:</strong> Participate in tree planting, educational workshops, and community outreach</>,
                <><strong>Skills-Based Volunteering:</strong> Contribute your expertise in marketing, design, writing, or tech</>,
                <><strong>Youth Leadership:</strong> Help mentor and train the next generation of changemakers</>,
                <><strong>Event Support:</strong> Assist with fundraising campaigns and community events</>,
              ]}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="lg">
                <a href={site.forms.volunteer} target="_blank" rel="noopener noreferrer">
                  Express interest <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={mailto("Volunteering with LHO")}>Email us instead</a>
              </Button>
            </div>
          </div>
          <Image
            src={jessyAmericanCenter}
            alt="LHO's Executive Director speaking at a youth event at the American Center Kampala"
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/4.4] w-full rounded-[1.75rem] object-cover object-[center_30%] shadow-xl"
          />
        </div>
      </section>

      {/* Partner */}
      <section id="partner" className="section-y scroll-mt-20 bg-muted">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <Image
            src={treePlantingChildren}
            alt="Pupils planting trees at their school"
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="order-2 aspect-[4/3.4] w-full rounded-[1.75rem] object-cover shadow-xl lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <span className="inline-block rounded-full bg-primary-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              School partnership
            </span>
            <h2 className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">Partner your school</h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">
              Partner with us to bring the Hearts for the Earth Initiative and Menstrual Health Initiative to your school.
              Our programmes are designed to integrate seamlessly with your curriculum while providing tangible benefits to
              your students and community.
            </p>
            <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Partnership benefits
            </h3>
            <CheckList
              className="mt-4"
              iconClassName="text-primary"
              items={[
                "Free fruit tree seedlings and planting support for your school compound",
                "Environmental education workshops and student leadership training",
                "Menstrual health education and product support for female students",
                "Community engagement opportunities and recognition",
              ]}
            />
            <Button asChild size="lg" className="mt-10">
              <a href={partnershipEmail}>
                <School /> Request partnership info
              </a>
            </Button>
          </div>
        </div>

        <div className="container-page mt-16">
          <div className="rounded-2xl border bg-card p-7 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="text-2xl font-medium text-primary md:text-3xl">Who we partner with</h3>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  Beyond schools, we collaborate with organisations that share our mission and values.
                </p>
              </div>
              <Button asChild variant="outline" className="self-start md:self-auto">
                <a href={mailto("Partnership enquiry", `Hello ${site.name},\n\nWe would like to explore a partnership with you.\n\nOrganisation: \nContact person: \nArea of interest: \n\nThank you!`)}>
                  <Handshake /> Talk to us about partnering
                </a>
              </Button>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2">
              {partnerTypes.map((t) => (
                <li key={t} className="rounded-full bg-primary-soft px-4 py-2 text-sm font-medium text-primary">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Donate */}
      <section id="donate" className="section-y scroll-mt-20">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <span className="inline-block rounded-full bg-accent-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Support our work
            </span>
            <h2 className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">
              Every contribution lifts a community
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">
              Your financial support helps sustain practical work with children, young people, women, families and
              vulnerable community members. Every contribution supports responsible, community-focused action.
            </p>
            <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Ways to support
            </h3>
            <CheckList
              className="mt-4"
              iconClassName="text-accent"
              items={[
                <><strong>One-Time Donation:</strong> Make an immediate impact with a single donation</>,
                <><strong>Monthly Giving:</strong> Provide sustained support as a monthly partner</>,
                <><strong>Corporate Sponsorship:</strong> Partner through your company&apos;s CSR initiatives</>,
                <><strong>Grants &amp; Foundations:</strong> Support us through institutional funding</>,
              ]}
            />
            <div className="mt-10 rounded-2xl border border-accent/25 bg-accent-soft p-7">
              <h3 className="font-display text-xl font-medium text-foreground">Your impact</h3>
              <dl className="mt-4 space-y-3">
                {[
                  ["$50", "provides sanitary products for 5 girls for 6 months"],
                  ["$100", "plants 50 fruit trees in a school"],
                  ["$500", "funds environmental training for 100 students"],
                ].map(([amount, text]) => (
                  <div key={amount} className="flex items-baseline gap-4">
                    <dt className="w-14 shrink-0 font-display text-2xl text-accent">{amount}</dt>
                    <dd className="text-foreground/85">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <DonationBox />
        </div>
      </section>

      {/* Questions */}
      <section className="section-y bg-muted">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-medium text-primary sm:text-4xl">Have questions?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We&apos;d love to hear from you. Reach out to discuss how you can get involved.
            </p>
            <p className="mt-6 font-display text-xl italic text-secondary">{site.motto}</p>
          </div>
          <ContactDetails />
        </div>
      </section>
    </>
  );
}

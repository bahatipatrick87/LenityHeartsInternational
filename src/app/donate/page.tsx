import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Droplets, GraduationCap, Package, ShieldCheck, Smartphone, Sprout } from "lucide-react";
import { DonationBox } from "@/components/sections/donation-box";
import { CheckList } from "@/components/sections/check-list";
import { ContactDetails } from "@/components/sections/contact-details";
import { site } from "@/content/site";
import { QrCode } from "@/components/sections/qr-code";
import mhasiGirls from "@/assets/mhasi-girls.jpg";

export const metadata: Metadata = {
  title: "Donate — Support Community-Led Action",
  description:
    "Donate to Lenity Hearts Organisation in US dollars by card, Mobile Money or bank transfer. Your donation supports girls' menstrual health, fruit trees in schools and skills for young people in Uganda.",
  alternates: { canonical: "/donate" },
  openGraph: { url: "/donate" },
};

const impacts = [
  { icon: Droplets, amount: "$50", text: "provides sanitary products for 5 girls for 6 months", tone: "bg-mhasi-soft text-mhasi" },
  { icon: Sprout, amount: "$100", text: "plants 50 fruit trees in a school", tone: "bg-secondary-soft text-secondary" },
  { icon: GraduationCap, amount: "$500", text: "funds environmental training for 100 students", tone: "bg-primary-soft text-primary" },
];

export default function DonatePage() {
  return (
    <>
      {/* Hero: on desktop the donation box sits beside the headline; on phones it follows it directly. */}
      <section className="ink-glow text-ink-foreground">
        <div className="container-page grid gap-10 pb-16 pt-14 md:pt-20 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14 lg:pb-24">
          <div className="lg:pt-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
              <Link href="/" className="-my-1 inline-block py-1 hover:text-white">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <span className="text-white/85" aria-current="page">
                Donate
              </span>
            </nav>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-8 bg-leaf" aria-hidden="true" />
              Donate
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.08] sm:text-5xl md:text-6xl">
              Your donation lifts a <em className="font-normal text-leaf">whole community.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              Your support helps sustain practical work with children, young people, women, families and vulnerable
              community members in Uganda. Every contribution supports responsible, community-focused action.
            </p>
            <h2 className="mt-10 text-lg font-semibold text-white">What your donation makes possible</h2>
            <ul className="mt-4 space-y-3">
              {impacts.map((i) => (
                <li key={i.amount} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${i.tone}`}>
                    <i.icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-white/80">
                    <strong className="font-display text-xl text-white">{i.amount}</strong> {i.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div id="give" className="scroll-mt-24">
            <DonationBox />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="space-y-10">
            <figure className="overflow-hidden rounded-2xl">
              <Image
                src={mhasiGirls}
                alt="Girls supported through LHO's menstrual health work"
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="bg-muted px-5 py-3 text-sm text-muted-foreground">
                Girls supported through our menstrual health work.
              </figcaption>
            </figure>
            <div>
              <h2 className="text-2xl font-medium text-primary">Other ways to support</h2>
              <CheckList
                className="mt-5"
                iconClassName="text-accent"
                items={[
                  <><strong>Monthly Giving:</strong> Provide sustained support as a monthly partner</>,
                  <><strong>Corporate Sponsorship:</strong> Partner through your company&apos;s CSR initiatives</>,
                  <><strong>Grants &amp; Foundations:</strong> Support us through institutional funding</>,
                  <>
                    <strong>Give your time:</strong>{" "}
                    <Link href="/get-involved#volunteer" className="text-primary underline-offset-4 hover:underline">
                      volunteer with us
                    </Link>
                  </>,
                ]}
              />
            </div>
          </div>
          <div className="lg:pt-2">
            <div>
              <h2 className="text-2xl font-medium text-primary">Questions about giving?</h2>
              <div className="mt-5">
                <ContactDetails />
              </div>
              <p className="mt-6 font-display text-xl italic text-secondary">{site.motto}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-muted">
        <div className="container-page grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border bg-card p-8">
            <span className="grid size-12 place-items-center rounded-xl bg-secondary-soft text-secondary">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-medium text-primary">Transparency &amp; integrity</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Integrity and transparency are core values at LHO. Donations go to one organisational bank account, every
              transaction needs at least two authorised signatories and supporting documents, and funds are used only for
              approved purposes. We prepare annual financial statements and report to our members every year.
            </p>
            <Link href="/team#governance" className="mt-5 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-primary hover:underline">
              How we are governed <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </article>

          <article className="rounded-2xl border bg-card p-8">
            <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
              <Package className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-medium text-primary">Prefer to give another way?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              You can also support us with items, skills or sponsorship. Tell us what you would like to offer and we will
              find the best way to put it to work in the community.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href="/contact?topic=in-kind" className="inline-flex items-center gap-1.5 py-2 text-primary hover:underline">
                Give items <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/contact?topic=partnering" className="inline-flex items-center gap-1.5 py-2 text-primary hover:underline">
                Sponsor or partner <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col rounded-2xl border bg-card p-8">
            <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
              <Smartphone className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-medium text-primary">Give from your phone</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Scan to open this page on your phone — handy for sharing at events and in printed materials.
            </p>
            {site.hasPublicUrl ? (
              <QrCode
                value={`${site.url}/donate`}
                label="QR code linking to the Lenity Hearts donation page"
                className="mt-5 w-44 border"
              />
            ) : (
              <p className="mt-5 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
                The QR code appears here once the website is live on its public address.
              </p>
            )}
          </article>
        </div>
      </section>
    </>
  );
}

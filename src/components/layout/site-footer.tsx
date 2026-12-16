import Link from "next/link";
import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { LogoFull } from "./logo";
import { YouTubeIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { QrCode } from "@/components/sections/qr-code";
import { site } from "@/content/site";

const explore = [
  { href: "/about", label: "About LHO" },
  { href: "/team", label: "Our Team" },
  { href: "/team#governance", label: "Governance" },
  { href: "/team#safeguarding", label: "Safeguarding" },
  { href: "/stories", label: "Stories" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
];

const programmes = [
  { href: "/programmes", label: "All our programmes" },
  { href: "/programmes#hei", label: "Hearts for the Earth (HEI)" },
  { href: "/programmes#menstrual-health", label: "Menstrual Health & MHASI" },
  { href: "/programmes#see", label: "Skills for Economic Empowerment" },
  { href: "/get-involved", label: "Volunteer or Partner" },
  { href: "/donate", label: "Donate" },
];

export async function SiteFooter() {
  return (
    <footer className="ink-glow text-ink-foreground">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:gap-12 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 max-w-sm md:col-span-1">
          <LogoFull className="w-32 sm:w-44" />
          <p className="mt-5 text-sm leading-relaxed text-white/70">
            A community-focused organisation working alongside local people to create practical, locally driven
            solutions.
          </p>
          <p className="mt-4 font-display text-lg italic text-leaf">{site.motto}</p>
          <div className="mt-6 flex items-center gap-4">
            {site.hasPublicUrl && (
              <QrCode value={`${site.url}/donate`} label="QR code linking to the donation page" className="size-28 shrink-0" />
            )}
            <div>
              {site.hasPublicUrl && <p className="text-xs text-white/60">Scan to give from your phone</p>}
              <Button asChild variant="accent" size="sm" className="mt-2">
                <Link href="/donate">
                  <Heart className="fill-current" /> Donate
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <FooterList title="Explore" links={explore} />
        <FooterList title="Our Work" links={programmes} />

        <div className="col-span-2 md:col-span-1">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere] hover:text-white">
                {site.email}
              </a>
            </li>
            {site.phones.map((p) => (
              <li key={p.href} className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                <a href={p.href} className="hover:text-white">
                  {p.display}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
              <span>
                {site.base.short}
                <span className="block text-white/60">Office: {site.location}</span>
              </span>
            </li>
          </ul>
          <a
            href={site.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/85 transition hover:border-white/50 hover:text-white"
          >
            <YouTubeIcon className="size-4" /> YouTube
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
            {site.registration && <span className="block sm:inline sm:before:mx-2 sm:before:content-['·']">{site.registration}</span>}
          </p>
          <p>A community-based organisation in {site.base.short}.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white/50">{title}</h2>
      <ul className="mt-4 space-y-1 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-1.5 text-white/80 transition hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

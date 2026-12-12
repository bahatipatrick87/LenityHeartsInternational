import Link from "next/link";
import { ArrowRight, Calendar, CircleCheck, Handshake, Heart, Users } from "lucide-react";
import { mhasiUpdates } from "@/content/programs";
import { mailto } from "@/content/site";
import { Button } from "@/components/ui/button";
import { LightboxGrid } from "./lightbox";

export function MhasiUpdates() {
  return (
    <div id="mhasi-updates" className="scroll-mt-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-mhasi-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-mhasi">
          Project updates
        </span>
        <h3 className="mt-5 text-3xl font-medium text-primary md:text-4xl">MHASI 2026 Updates</h3>
        <p className="mt-4 text-lg text-muted-foreground">
          Follow our journey as we work to break the silence around menstrual health through awareness, education,
          advocacy, and community engagement.
        </p>
      </div>

      <ol className="relative mt-12 space-y-10 border-l-2 border-mhasi/25 pl-6 md:ml-4 md:pl-10">
        {mhasiUpdates.map((update) => (
          <li key={update.title} className="relative">
            <span
              className="absolute -left-[33px] top-8 size-4 rounded-full bg-mhasi ring-4 ring-mhasi-soft md:-left-[49px]"
              aria-hidden="true"
            />
            <article className="rounded-2xl border border-mhasi/20 bg-card p-6 md:p-10">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="size-4 text-mhasi" aria-hidden="true" />
                <time>{update.date}</time>
              </p>
              <h4 className="mt-3 font-display text-2xl font-medium text-foreground md:text-3xl">{update.title}</h4>
              <div className="mt-5 space-y-4 leading-relaxed text-foreground/85">
                {update.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {update.gallery && (
                <LightboxGrid
                  images={update.gallery.map((g) => ({ ...g, alt: g.caption }))}
                  className={update.gallery.length === 1 ? "mt-8 max-w-xl grid-cols-1 md:grid-cols-1" : "mt-8 md:grid-cols-2"}
                  tileClassName="aspect-[16/9]"
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
              )}

              {update.videoUrl && (
                <div className="mt-8 aspect-video overflow-hidden rounded-xl">
                  <iframe
                    src={update.videoUrl}
                    title={`${update.title} video`}
                    className="size-full"
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              <h5 className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Activity highlights</h5>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {update.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 rounded-xl bg-mhasi-soft p-4 text-sm font-medium">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-mhasi" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {update.comingUp && (
                <div className="mt-8 rounded-xl border border-dashed border-mhasi/40 p-6">
                  <h5 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Coming up next</h5>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {update.comingUp.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground/85">
                        <ArrowRight className="size-4 shrink-0 text-mhasi" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>

      <div className="mt-12 rounded-2xl bg-mhasi-soft p-8 md:p-10">
        <h4 className="font-display text-2xl font-medium text-foreground">Follow Our Journey</h4>
        <p className="mt-3 max-w-3xl text-foreground/80">
          As MHASI 2026 continues, we&apos;ll regularly share campaign milestones, stories, photos, and community activities.
          Stay connected to see the impact we&apos;re creating together.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="mhasi">
            <a href={mailto("MHASI 2026 - My Story")}>
              <Heart /> Share Your Story
            </a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/get-involved#volunteer">
              <Users /> Become a Volunteer
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/get-involved#partner">
              <Handshake /> Partner With Us
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

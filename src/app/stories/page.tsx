import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { LightboxGrid } from "@/components/sections/lightbox";
import { ArticleCard } from "@/components/sections/article-card";
import { Button } from "@/components/ui/button";
import { YouTubeIcon } from "@/components/ui/icons";
import { galleryImages } from "@/content/gallery";
import { sortedArticles } from "@/content/articles";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Stories From Our Communities",
  description: "Follow stories, photos and updates from Lenity Hearts Organisation's ongoing work with communities.",
  alternates: { canonical: "/stories" },
  openGraph: { url: "/stories" },
};

export default function StoriesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Stories"
        eyebrow="Stories & updates"
        title="Stories from our work alongside communities"
        description="Photos, videos and articles capturing moments of impact from our programmes and community activities."
      >
        <Button asChild variant="light">
          <a href="#gallery">Photo gallery</a>
        </Button>
        <Button asChild variant="outline-light">
          <a href="#articles">Articles</a>
        </Button>
      </PageHero>

      <section id="gallery" className="section-y scroll-mt-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Gallery"
            title="Photo Gallery"
            description="Capturing moments of impact from our programmes and community activities. Select a photo to view it full size."
          />
          <LightboxGrid images={galleryImages} className="mt-12" />
        </div>
      </section>

      <section id="videos" className="bg-muted">
        <div className="container-page py-16">
          <div className="flex flex-col items-start gap-8 rounded-2xl border bg-card p-6 sm:p-8 md:flex-row md:items-center md:p-12">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#ff0033]/10 text-[#e60023]">
              <YouTubeIcon className="size-8" />
            </span>
            <div className="flex-1">
              <h2 className="text-3xl font-medium text-primary">Watch Our Story</h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Follow our journey and see the impact of our programmes through video. Subscribe to our channel for the
                latest updates and stories from our community.
              </p>
            </div>
            <Button asChild size="lg">
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">
                Visit our YouTube channel <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section id="articles" className="section-y scroll-mt-20">
        <div className="container-page">
          <SectionHeading eyebrow="Read" title="Articles & Updates" description="The latest news and stories from our organisation." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

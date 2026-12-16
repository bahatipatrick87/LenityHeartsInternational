import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  image?: { src: StaticImageData; alt: string };
  children?: React.ReactNode;
  breadcrumb?: string;
};

/** Deep-navy page header shared by every inner page. */
export function PageHero({ eyebrow, title, description, image, children, breadcrumb }: PageHeroProps) {
  return (
    <section className="ink-glow relative overflow-hidden text-ink-foreground">
      <div
        className={cn(
          "container-page relative grid items-center gap-12 py-16 md:py-24",
          image && "lg:grid-cols-[1.15fr_0.85fr]",
        )}
      >
        <div className="animate-fade-up">
          {breadcrumb && (
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-white/60">
              <Link href="/" className="-my-1 inline-block py-1 hover:text-white">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <span className="text-white/85" aria-current="page">
                {breadcrumb}
              </span>
            </nav>
          )}
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-8 bg-leaf" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.08] sm:text-5xl md:text-6xl">{title}</h1>
          {description && (
            <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{description}</div>
          )}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>

        {image && (
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 rotate-3 rounded-2xl bg-leaf/20" aria-hidden="true" />
            <Image
              src={image.src}
              alt={image.alt}
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>
        )}
      </div>
    </section>
  );
}

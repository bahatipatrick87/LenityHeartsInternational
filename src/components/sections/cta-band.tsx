import { site } from "@/content/site";

/** Closing call-to-action band used at the foot of most pages. */
export function CtaBand({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="ink-glow relative overflow-hidden rounded-[2rem] px-6 py-16 text-center text-ink-foreground sm:px-12 md:py-20">
          {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">{eyebrow}</p>}
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">{title}</h2>
          {description && <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{description}</p>}
          {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
          <p className="mt-10 font-display text-lg italic text-white/70">{site.motto}</p>
        </div>
      </div>
    </section>
  );
}

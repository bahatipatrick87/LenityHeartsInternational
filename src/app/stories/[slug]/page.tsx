import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articles, getInternalArticle, type ArticleBlock } from "@/content/articles";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.filter((a) => a.kind === "internal").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getInternalArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author }],
    alternates: { canonical: `/stories/${article.slug}` },
    openGraph: { type: "article", url: `/stories/${article.slug}`, publishedTime: article.date, authors: [article.author] },
  };
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-12 text-3xl font-medium text-primary first:mt-0">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 font-sans text-xl font-semibold tracking-normal text-foreground">{block.text}</h3>;
    case "p":
      return <p className="mt-4 text-lg leading-[1.8] text-foreground/85">{block.text}</p>;
    case "list":
      return (
        <ul className="mt-4 space-y-3 pl-1">
          {block.items.map((item) => (
            <li key={item.text} className="flex gap-3 text-lg leading-relaxed text-foreground/85">
              <span className="mt-3 size-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
              <span>
                {item.lead && <strong className="font-semibold text-foreground">{item.lead}: </strong>}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

export default async function ArticlePage({ params }: Props) {
  const article = getInternalArticle((await params).slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <article>
      <header className="ink-glow text-ink-foreground">
        <div className="container-page max-w-4xl py-16 md:py-24">
          <Link href="/stories" className="inline-flex items-center gap-2 py-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Stories
          </Link>
          <h1 className="mt-8 text-4xl font-medium leading-[1.1] md:text-6xl">{article.title}</h1>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-white/75">
            <span className="flex items-center gap-2">
              <User className="size-4" aria-hidden="true" />
              {article.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="size-4" aria-hidden="true" />
              <time dateTime={article.date}>{article.displayDate}</time>
            </span>
          </div>
        </div>
      </header>

      <div className="container-page max-w-3xl py-16 md:py-20">
        {article.body.map((block, i) => (
          <Block key={i} block={block} />
        ))}

        <aside className="mt-16 rounded-2xl bg-muted p-8">
          <p className="font-display text-2xl text-primary">Join us on this journey.</p>
          <p className="mt-2 text-muted-foreground">Volunteer, partner or support community-led action.</p>
          <Button asChild variant="accent" className="mt-6">
            <Link href="/get-involved">
              Get Involved <ArrowRight />
            </Link>
          </Button>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}

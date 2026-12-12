import Link from "next/link";
import { ArrowUpRight, Calendar, User } from "lucide-react";
import { articleHref, type Article } from "@/content/articles";

export function ArticleCard({ article }: { article: Article }) {
  const external = article.kind === "external";
  const href = articleHref(article);
  const content = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-secondary-soft px-3 py-1 text-xs font-semibold text-secondary">
          {external ? `On ${article.source}` : "Article"}
        </span>
        <ArrowUpRight
          className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-6 text-2xl font-medium leading-snug text-foreground group-hover:text-primary">{article.title}</h3>
      <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">{article.excerpt}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <User className="size-4" aria-hidden="true" />
          {article.author}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="size-4" aria-hidden="true" />
          <time dateTime={article.date}>{article.displayDate}</time>
        </span>
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col rounded-2xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_40px_-20px_hsl(214_60%_20%/0.35)]";

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
      <span className="sr-only">(opens {article.source} in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

#!/usr/bin/env node
/**
 * Warm Vercel's image cache after a deploy, so visitors never wait for an image to be resized on first view.
 *
 * Reads the live sitemap, collects every /_next/image variant referenced by each page (all srcset widths),
 * and requests each one as WebP. Run after each production deploy:
 *
 *   npm run warm-images                      # uses NEXT_PUBLIC_SITE_URL or the Vercel production URL
 *   npm run warm-images -- https://example.org
 */

const base = (process.argv[2] ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://lenity-hearts-international.vercel.app").replace(/\/$/, "");
const CONCURRENCY = 6;

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (pages.length === 0) throw new Error(`No pages found in ${base}/sitemap.xml`);

const variants = new Set();
for (const path of pages) {
  const html = await (await fetch(base + path)).text();
  for (const [, list] of html.matchAll(/(?:srcSet|imageSrcSet)="([^"]+)"/g)) {
    for (const entry of list.split(",")) {
      const url = entry.trim().split(/\s+/)[0]?.replace(/&amp;/g, "&");
      if (url?.startsWith("/_next/image")) variants.add(url);
    }
  }
}

const queue = [...variants];
const counts = { HIT: 0, MISS: 0, STALE: 0, other: 0, failed: 0 };
async function worker() {
  for (let url = queue.shift(); url; url = queue.shift()) {
    try {
      const res = await fetch(base + url, { headers: { Accept: "image/webp,image/*" } });
      await res.arrayBuffer();
      const cache = res.ok ? (res.headers.get("x-vercel-cache") ?? "other") : "failed";
      counts[cache in counts ? cache : "other"]++;
    } catch {
      counts.failed++;
    }
  }
}
const started = Date.now();
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log(
  `Warmed ${variants.size} image variants across ${pages.length} pages in ${((Date.now() - started) / 1000).toFixed(1)}s ` +
    `(already cached: ${counts.HIT}, newly generated: ${counts.MISS}, stale: ${counts.STALE}, other: ${counts.other}, failed: ${counts.failed})`,
);

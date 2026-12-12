import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating "N" development badge (it never appears in production; errors still show in dev).
  devIndicators: false,
  images: {
    // WebP only: much faster to generate than AVIF on a first (uncached) request, and still ~30% smaller than JPEG.
    formats: ["image/webp"],
    // Fewer widths = fewer variants for Vercel to generate and a far higher cache-hit rate.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256, 384],
    // Let browsers and the CDN keep optimised images (e.g. team photos from /public) for 31 days.
    minimumCacheTTL: 2678400,
  },
  // Legacy entry-point URL from the previous single-page build.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      // Renamed pages: old links and bookmarks keep working (browsers keep the #anchor).
      { source: "/programs", destination: "/programmes", permanent: true },
      { source: "/services", destination: "/programmes", permanent: true },
      { source: "/media", destination: "/stories", permanent: true },
      { source: "/media/:slug", destination: "/stories/:slug", permanent: true },
    ];
  },
};

export default nextConfig;

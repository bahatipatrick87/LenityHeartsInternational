import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { SiteHeader, TopBar } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ThemeProvider } from "@/components/layout/theme";
import { site } from "@/content/site";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline.replace(/\.$/, "")}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    "community organisation",
    "NGO Uganda",
    "health",
    "education",
    "youth empowerment",
    "women empowerment",
    "livelihoods",
    "agriculture",
    "menstrual health",
    "tree planting",
    "Luweero",
    "Kampala",
    "Uganda",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_UG", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b121d" },
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/images/brand/lho-logo.png`,
  slogan: site.motto,
  description: site.description,
  email: site.email,
  telephone: site.phones.map((p) => p.display),
  address: [
    { "@type": "PostalAddress", streetAddress: "Kazinga village, Bamugolodde parish", addressLocality: "Butuntumula", addressRegion: "Luweero District", addressCountry: "UG" },
    { "@type": "PostalAddress", addressLocality: "Kampala", addressCountry: "UG" },
  ],
  areaServed: "Luweero District, Uganda",
  sameAs: [site.social.youtube],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <TopBar />
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <Toaster position="bottom-center" richColors closeButton />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

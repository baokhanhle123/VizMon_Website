import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Newsreader } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { DEFAULT_LANGUAGE } from "@/constants";
import { SITE } from "@/constants/site";
import { translate } from "@/utils";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  // Consumed by `--font-sans` in globals.css. Keep these two names in sync.
  // The `vietnamese` subset stays even though the site copy is English: the
  // author, supervisor and affiliation names are Vietnamese, and without it
  // "Lê Bảo Khánh" and "Diệp Thanh Đăng" fall back mid-word to a system font.
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  // Consumed by `--font-serif`. The display face: hero headline, section titles
  // and the claim lines that carry the page's argument. A serif is doing real
  // work here rather than decoration — this site documents published research,
  // and nothing else on the page says so typographically.
  //
  // Variable, so no `weight` list: the whole 200–800 axis arrives in one file
  // and the display sizes can be tuned without another network request. The
  // `vietnamese` subset costs nothing unless a Vietnamese glyph is actually
  // set in this face (unicode-range gates the download), and having it means a
  // title or pull quote containing one cannot fall back mid-word.
  variable: "--font-newsreader",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  // Consumed by `--font-mono`. Used for metrics, node identifiers, query
  // fragments and code — the parts of this site that are literally console
  // output, where digit alignment carries meaning.
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  // Required for the relative OpenGraph/Twitter URLs below to resolve.
  // Set NEXT_PUBLIC_SITE_URL to your production domain before deploying.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  keywords: [
    "HPC monitoring",
    "natural language interface",
    "text-to-visualization",
    "text-to-SQL",
    "large language models",
    "data visualization",
    "virtual sensor",
    "TimescaleDB",
    "InfluxDB",
    "Grafana",
  ],
  authors: SITE.authors.map((name) => ({ name })),
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The site ships a single language, so this is a constant rather than a
  // cookie read. That keeps every `translate(language, key)` call site
  // identically shaped while letting the whole route prerender statically —
  // `await cookies()` would opt the app into dynamic rendering. To restore
  // per-visitor languages, make this component `async` and read
  // `resolveLanguage((await cookies()).get(LANGUAGE_COOKIE)?.value)`.
  const language = DEFAULT_LANGUAGE;

  return (
    // `data-scroll-behavior="smooth"` asks Next.js to suppress smooth scrolling
    // during route transitions; without it, Next 16 leaves `scroll-smooth`
    // applied and navigations animate instead of jumping.
    // All three next/font variable classes MUST be on <html>, not <body>.
    // `--font-sans`, `--font-serif` and `--font-mono` are declared at `:root`
    // (by @theme) and reference these variables; custom properties are
    // substituted where they are *declared*, so if the font variables only
    // existed on <body>, all three would resolve against an undefined variable
    // at :root, become guaranteed-invalid, and <body> would inherit that
    // instead of the font.
    <html
      lang={language}
      className={`${beVietnamPro.variable} ${newsreader.variable} ${jetBrainsMono.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">
        {/* Skip navigation link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-primary focus:text-background focus:rounded-button focus:shadow-lg focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          {translate(language, "a11y.skipToContent")}
        </a>
        <LanguageProvider initialLanguage={language}>{children}</LanguageProvider>
      </body>
    </html>
  );
}

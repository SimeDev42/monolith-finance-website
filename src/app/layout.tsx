import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { GITHUB_URL, LICENSE_URL } from "@/lib/monolith-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://monolith.simeone.cc";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06070a" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Monolith — Radically Private Personal Finance",
  description:
    "Track your net worth, cash flow, and documents privately on your own hardware. Self-hosted AES-256-GCM finance dashboard with European PSD2 bank sync and local Ollama AI.",
  applicationName: "Monolith",
  keywords: [
    "self-hosted personal finance",
    "local-first finance dashboard",
    "AES-256-GCM encrypted sqlite",
    "privacy-first document vault",
    "Enable Banking PSD2",
    "Ollama local AI finance",
    "open source finance app",
  ],
  authors: [{ name: "SimeDev42", url: GITHUB_URL }],
  creator: "SimeDev42",
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Monolith — Radically Private Personal Finance",
    description:
      "Track your net worth, cash flow, and documents privately on your own hardware.",
    url: "/",
    siteName: "Monolith",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monolith — Radically Private Personal Finance",
    description:
      "Track your net worth, cash flow, and documents privately on your own hardware.",
  },
};

const SOFTWARE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Monolith",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Linux, macOS, Windows, Docker",
  description:
    "Track your net worth, cash flow, and documents privately on your own hardware.",
  license: LICENSE_URL,
  codeRepository: GITHUB_URL,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("monolith_site_theme");if(t==="light"){document.documentElement.classList.remove("dark");}else{document.documentElement.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SOFTWARE_JSON_LD),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-emerald-500/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <MotionProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <SiteFooter />
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

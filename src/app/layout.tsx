import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import type { ReactNode } from "react";
import { Barlow, Michroma } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { CookieSettings } from "@/components/ui/CookieSettings";
import { homeContent } from "@/content/home";
import {
  getServerConsent,
  getServerPrefs,
  hasGpcOrDnt,
} from "@/lib/cookies/server";
import { getSiteUrl } from "@/lib/env";
import "@/styles/globals.css";

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeContent.meta.title,
    template: "%s",
  },
  description: homeContent.meta.description,
  keywords: [
    "Agnipaksha",
    "Agnipaksha official website",
    "Agnipaksha rocketry",
    "Agnipaksha team",
    "Team Agnipaksha",
    "VIT Bhopal rocketry",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Agnipaksha",
    title: homeContent.meta.title,
    description: homeContent.meta.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: homeContent.meta.title,
    description: homeContent.meta.description,
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [cookieStore, headerList] = await Promise.all([cookies(), headers()]);
  const initialConsent = getServerConsent(cookieStore);
  const initialPrefs = initialConsent?.prefs
    ? getServerPrefs(cookieStore)
    : undefined;
  const initialGpcOrDnt = hasGpcOrDnt(headerList);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${michroma.variable} ${barlow.variable}`}
    >
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "Agnipaksha",
            alternateName: ["Team Agnipaksha", "Agnipaksha Rocketry"],
            url: siteUrl,
            description: homeContent.meta.description,
            logo: {
              "@type": "ImageObject",
              url: `${siteUrl}/images/home/team%20logo.jpeg`,
            },
            email: "agnipaksha.vitbhopal@gmail.com",
            parentOrganization: {
              "@type": "CollegeOrUniversity",
              name: "VIT Bhopal University",
            },
            sameAs: [
              "https://www.instagram.com/agnipaksha",
              "https://youtube.com/@agnipaksha",
              "https://www.linkedin.com/company/agnipaksha",
            ],
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            name: "Agnipaksha",
            alternateName: "Team Agnipaksha",
            url: siteUrl,
            description: homeContent.meta.description,
            inLanguage: "en",
            publisher: {
              "@id": `${siteUrl}/#organization`,
            },
          }}
        />
        <PreferencesProvider
          initialConsent={initialConsent}
          initialPrefs={
            initialPrefs ?? {
              motion: "auto",
              slideshowAutoplay: true,
              topSections: {},
            }
          }
          initialGpcOrDnt={initialGpcOrDnt}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 focus:bg-bg focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:uppercase focus:tracking-widest focus:text-text focus:border focus:border-accent"
          >
            Skip to content
          </a>
          <Navbar />
          {/* Reserve at least 100svh so streaming content never shifts the footer into view */}
          <div id="main-content" tabIndex={-1} className="hero-min-h">
            {children}
          </div>
          <Footer />
          <CookieBanner />
          <CookieSettings />
        </PreferencesProvider>
      </body>
    </html>
  );
}

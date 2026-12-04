import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Barlow, Michroma } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeContent } from "@/content/home";
import { getEnv } from "@/lib/env";
import "@/styles/globals.css";

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

const siteUrl = getEnv().NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeContent.meta.title,
    template: "%s",
  },
  description: homeContent.meta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Team Agnipaksha",
    title: homeContent.meta.title,
    description: homeContent.meta.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: homeContent.meta.title,
    description: homeContent.meta.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${michroma.variable} ${barlow.variable}`}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Team Agnipaksha",
            url: siteUrl,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Team Agnipaksha",
            url: siteUrl,
          }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

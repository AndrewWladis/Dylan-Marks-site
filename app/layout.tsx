import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "./site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
const description = site.bio.lead;
const heroImage = site.coverImages[0]?.src
  ? `${siteUrl.replace(/\/$/, "")}${site.coverImages[0].src}`
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}`,
    template: `%s — ${site.name}`,
  },
  description,
  openGraph: {
    title: `${site.name}`,
    description,
    type: "website",
    locale: "en_US",
    ...(heroImage ? { images: [{ url: heroImage, alt: site.coverImages[0].alt }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description,
    ...(heroImage ? { images: [heroImage] } : {}),
  },
  alternates: {
    canonical: "/",
  },
};

/** Omit unfinished profile URLs from schema.org sameAs */
const placeholderSocial = new Set([
  "https://www.linkedin.com/",
  "https://x.com/",
  "https://www.instagram.com/",
]);

const sameAs = [site.social.linkedin, site.social.x, site.social.instagram].filter(
  (u) => u && !placeholderSocial.has(u)
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  description,
  email: `mailto:${site.email}`,
  ...(heroImage ? { image: heroImage } : {}),
  ...(sameAs.length ? { sameAs } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}

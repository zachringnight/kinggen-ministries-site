import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "./config/site";
import { Header, Footer, BackToTopButton, MotionReady } from "./components";

const fontHeading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading-loader",
  display: "swap",
});

const fontSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-sans-loader",
  display: "swap",
});

const siteUrl = siteConfig.url;
// Used for OpenGraph/Twitter cards so previews render with a meaningful
// title-and-tagline pair instead of just the bare site name.
const socialTitle = `${siteConfig.name} · ${siteConfig.tagline}`;
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: siteConfig.name,
  url: siteUrl,
  taxID: siteConfig.ein,
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.line2}, ${siteConfig.address.line3}`,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: "US",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "pastoral counseling",
    "Christian counseling",
    "women's ministry",
    "free counseling",
    "clinical pastoral care",
    "faith-based counseling",
    "gospel-centered",
    "nonprofit",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.name,
    title: socialTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/brand/headers/homepage-hero.webp",
        width: 1920,
        height: 842,
        type: "image/webp",
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: siteConfig.description,
    images: ["/brand/headers/homepage-hero.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon-32x32.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontHeading.variable} ${fontSans.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionReady />
        <Header />
        <main id="main-content" className="flex-grow bg-brand-cream">
          {children}
        </main>
        <BackToTopButton />
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { pageMetadata } from "./config/page-metadata";
import { siteConfig } from "./config/site";
import { Header, Footer, BackToTopButton } from "./components";

const fontHeading = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-normal.woff2", weight: "600 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "600 700", style: "italic" },
  ],
  variable: "--font-heading-loader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const fontSans = localFont({
  src: [
    { path: "./fonts/nunito-sans-normal.woff2", weight: "300 800", style: "normal" },
    { path: "./fonts/nunito-sans-italic.woff2", weight: "300 800", style: "italic" },
  ],
  variable: "--font-sans-loader",
  display: "swap",
});

const siteUrl = siteConfig.url;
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
  ...pageMetadata("/", { title: siteConfig.tagline.replace(/\.$/, ""), description: siteConfig.description }),
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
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

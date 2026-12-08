import type { Metadata } from "next";
import { siteConfig } from "./site";

const image = {
  url: new URL("/brand/share/kinggen-ministries.jpg", siteConfig.url).href,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "KingGen Ministries logo with stacked stones and a cross",
};

export function pageMetadata(path: string, { title, description }: { title: string; description: string }): Metadata {
  const url = new URL(path, siteConfig.url).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

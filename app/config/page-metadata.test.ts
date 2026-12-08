import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { pageMetadata } from "./page-metadata";
import { siteConfig } from "./site";

describe("public link previews", () => {
  it("uses the shared page URL and the referral policy copy", () => {
    const policy = siteConfig.serviceAvailability.referralPolicy;
    const title = policy.title;
    const description = policy.paragraphs[0];
    const result = pageMetadata("/services", { title, description });
    const url = new URL("/services", siteConfig.url).href;

    expect(result.alternates?.canonical).toBe(url);
    expect(result.openGraph).toMatchObject({ title, description, url, siteName: siteConfig.name });
    expect(result.twitter).toMatchObject({ title, description, card: "summary_large_image" });
  });

  it("publishes a decodable preview image at the advertised dimensions", async () => {
    const meta = pageMetadata("/", { title: "Home", description: siteConfig.description });
    const [image] = meta.openGraph?.images as { url: string; width: number; height: number }[];
    const asset = new URL(image.url);
    expect(asset.origin).toBe(siteConfig.url);
    const bytes = readFileSync(resolve("public", "." + asset.pathname));
    expect(await sharp(bytes).metadata()).toMatchObject({ format: "jpeg", width: image.width, height: image.height });
  });
});

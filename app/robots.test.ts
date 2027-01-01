import { describe, expect, it } from "vitest";
import { metadata as aboutMetadata } from "./about/layout";
import { metadata as adminMetadata } from "./admin/layout";
import robots from "./robots";
import sitemap from "./sitemap";

const [rule] = [robots().rules].flat();
const disallowed = [rule.disallow ?? []].flat();

describe("search engine visibility", () => {
  it("keeps the admin page out of search results", () => {
    expect(adminMetadata.robots).toEqual({ index: false, follow: false });
    expect(adminMetadata.alternates?.canonical).toBeUndefined();
  });

  it("lets search engines open the admin page so they can read its noindex tag", () => {
    expect(disallowed).toEqual(["/api"]);
  });

  it("keeps every sitemap page open to search engines", () => {
    expect(rule).toMatchObject({ userAgent: "*", allow: "/" });
    const paths = sitemap().map(({ url }) => new URL(url).pathname);
    expect(paths).toContain("/about");
    expect(paths.filter((path) => disallowed.some((prefix) => path.startsWith(prefix)))).toEqual([]);
    expect(aboutMetadata.robots).toBeUndefined();
  });
});

import { pageMetadata } from "../config/page-metadata";

export const metadata = pageMetadata("/about", {
  title: "About Us",
  description:
    "Learn about KingGen Ministries and our mission to provide Gospel-centered counseling for women in need.",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

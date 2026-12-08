import { ReactNode } from "react";
import InnerPageHero from "./InnerPageHero";

interface PageHeroProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <InnerPageHero title={title} subtitle={description}>
      {children}
    </InnerPageHero>
  );
}

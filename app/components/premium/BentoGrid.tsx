import type { ReactNode } from "react";

type BentoSpan = "feature" | "tall" | "wide" | "side" | "default";

const spanClass: Record<BentoSpan, string> = {
  feature: "md:col-span-7 md:row-span-2",
  tall: "md:col-span-5 md:row-span-2",
  wide: "md:col-span-6",
  side: "md:col-span-7",
  default: "md:col-span-5",
};

export function BentoGrid({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6 ${className}`}>{children}</div>;
}

export function BentoItem({
  children,
  span = "default",
  className = "",
}: {
  children: ReactNode;
  span?: BentoSpan;
  className?: string;
}) {
  return <div className={`${spanClass[span]} ${className}`}>{children}</div>;
}

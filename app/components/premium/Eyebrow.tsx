import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  /** Render as a heading when the label names its section (keeps the outline intact). */
  as?: "p" | "h2" | "h3";
  tone?: "gold" | "gold-light";
  align?: "left" | "center";
  className?: string;
}

export default function Eyebrow({
  children,
  as: Tag = "p",
  tone = "gold",
  align = "left",
  className = "",
}: EyebrowProps) {
  // Deep gold keeps 12-14px labels at AA on cream and white; gold-light is for dark surfaces.
  const color = tone === "gold-light" ? "text-brand-gold-light" : "text-brand-gold-deep";

  return (
    <Tag
      data-eyebrow={align}
      className={`flex items-center gap-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] ${color} ${
        align === "center" ? "justify-center" : ""
      } ${className}`}
    >
      <span aria-hidden="true" className="inline-block h-[1.5px] w-9 shrink-0 bg-brand-gold" />
      <span>{children}</span>
    </Tag>
  );
}

import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  tone?: "gold" | "gold-light";
  align?: "left" | "center";
  className?: string;
}

export default function Eyebrow({ children, tone = "gold", align = "left", className = "" }: EyebrowProps) {
  const color = tone === "gold-light" ? "text-brand-gold-light" : "text-brand-gold-dark";

  return (
    <p
      className={`flex items-center gap-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] ${color} ${
        align === "center" ? "justify-center" : ""
      } ${className}`}
    >
      <span aria-hidden="true" className="inline-block h-[1.5px] w-9 shrink-0 bg-brand-gold" />
      <span>{children}</span>
    </p>
  );
}

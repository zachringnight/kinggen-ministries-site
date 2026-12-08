import { ReactNode } from "react";

type SectionVariant =
  | "default"
  | "white"
  | "light"
  | "soft"
  | "primary"
  | "dark"
  | "art-cream"
  | "art-green"
  | "kinggen-branded"
  | "cross-light"
  | "cross-green"
  | "sanctuary"
  | "paper";

type ContainerSize = "default" | "narrow" | "wide" | "full";
type SectionPadding = "none" | "sm" | "md" | "lg" | "xl";

interface SectionProps {
  children: ReactNode;
  variant?: SectionVariant;
  className?: string;
  id?: string;
  containerSize?: ContainerSize;
  padding?: SectionPadding;
  /** Soft gold radial light (dark surfaces). */
  glow?: "left" | "right" | "none";
}

const darkVariants = new Set<SectionVariant>([
  "primary",
  "dark",
  "art-green",
  "kinggen-branded",
  "cross-green",
  "sanctuary",
]);

const variantStyles: Record<SectionVariant, string> = {
  default: "bg-brand-soft text-text-primary",
  white: "bg-white text-text-primary",
  light: "bg-brand-light text-text-primary",
  soft: "bg-brand-cream text-text-primary",
  primary: "bg-brand-primary text-white",
  dark: "bg-brand-primary text-white",
  "art-cream": "bg-brand-cream text-text-primary",
  "art-green": "bg-brand-primary text-white",
  "kinggen-branded": "bg-brand-primary text-white",
  "cross-light": "bg-brand-cream text-text-primary",
  "cross-green": "bg-brand-primary text-white",
  sanctuary: "surface-sanctuary",
  paper: "surface-paper",
};

const containerSizes: Record<ContainerSize, string> = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
  wide: "max-w-screen-2xl",
  full: "max-w-full",
};

const paddingStyles: Record<SectionPadding, string> = {
  none: "py-0",
  sm: "py-8 md:py-10",
  md: "py-10 md:py-12",
  lg: "py-12 md:py-16",
  xl: "py-12 md:py-16",
};

export default function Section({
  children,
  variant = "default",
  className = "",
  id,
  containerSize = "default",
  padding = "lg",
  glow = "none",
}: SectionProps) {
  const isDarkSection = darkVariants.has(variant);

  return (
    <section
      id={id}
      className={`${variantStyles[variant]} ${paddingStyles[padding]} ${isDarkSection ? "section-dark" : "section-light"} ${className} relative overflow-hidden isolate`}
    >
      {glow !== "none" && (
        <div aria-hidden="true" className={`gold-glow -top-1/3 ${glow === "left" ? "-left-[12%]" : "-right-[12%]"}`} />
      )}

      <div className={`container mx-auto px-4 lg:px-8 ${containerSizes[containerSize]} relative z-10`}>{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeader({ title, subtitle, centered = true, light = false, className = "" }: SectionHeaderProps) {
  return (
    <div className={`mb-8 md:mb-10 ${centered ? "text-center" : ""} ${className}`}>
      <div
        className={`h-[2px] w-12 rounded-full bg-gradient-to-r from-brand-accent to-brand-primary/70 ${centered ? "mx-auto" : ""} mb-5 opacity-85`}
      />
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.45rem] font-bold font-heading mb-3 ${light ? "text-white" : "text-text-primary"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-white/95" : "text-text-secondary"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

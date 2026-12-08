import InnerPageHero from "./InnerPageHero";
import { ReactNode } from "react";
import Button from "./Button";
import OptimizedBackground from "./OptimizedBackground";
import { BrandLockup } from "./Logo";

interface HeroProps {
  title: string | ReactNode;
  subtitle?: string;
  description?: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  centered?: boolean;
  size?: "default" | "large" | "small";
  variant?: "gradient" | "image" | "simple";
  children?: ReactNode;
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  centered = true,
  size = "default",
  variant = "gradient",
  children,
}: HeroProps) {
  const sizeStyles = {
    small: "py-12 md:py-16",
    default: "py-16 md:py-24 lg:py-24",
    large: "py-20 md:py-24 lg:py-24",
  };

  const variantStyles = {
    gradient: "hero-gradient text-white",
    image: "bg-brand-primary text-white relative",
    simple: "bg-brand-light",
  };

  return (
    <section className={`${variantStyles[variant]} ${sizeStyles[size]} relative overflow-hidden`}>
      {/* Decorative dot pattern */}
      {variant === "gradient" && <div className="absolute inset-0 pattern-dots" />}

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className={`${centered ? "text-center max-w-4xl mx-auto" : "max-w-3xl"}`}>
          {/* Subtitle/Eyebrow */}
          {subtitle && (
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                variant === "simple" ? "bg-brand-primary/10 text-brand-primary" : "bg-white/10 text-white/95"
              } text-sm font-medium mb-6 animate-fade-in-up`}
            >
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse-soft" />
              {subtitle}
            </div>
          )}

          {/* Title */}
          <h1
            className={`text-[clamp(2rem,6vw,4.5rem)] font-bold font-heading mb-6 leading-tight animate-fade-in-up stagger-1 ${
              variant === "simple" ? "text-text-primary" : ""
            }`}
          >
            {title}
          </h1>

          {/* Description */}
          {description && (
            <p
              className={`text-lg md:text-xl lg:text-2xl mb-10 leading-relaxed animate-fade-in-up stagger-2 ${
                variant === "simple" ? "text-text-secondary" : "text-white/95"
              }`}
            >
              {description}
            </p>
          )}

          {/* CTA Buttons */}
          {(primaryCTA || secondaryCTA) && (
            <div
              className={`flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-3 ${
                centered ? "justify-center" : ""
              }`}
            >
              {primaryCTA && (
                <Button href={primaryCTA.href} variant={variant === "simple" ? "primary" : "white"} size="lg">
                  {primaryCTA.text}
                </Button>
              )}
              {secondaryCTA && (
                <Button href={secondaryCTA.href} variant={variant === "simple" ? "outline" : "accent"} size="lg">
                  {secondaryCTA.text}
                </Button>
              )}
            </div>
          )}

          {/* Additional content */}
          {children && <div className="mt-12 animate-fade-in-up stagger-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}

type PageHeroBackground =
  | "kinggen-branded"
  | "green-texture"
  | "green-art"
  | "sage"
  | "cream"
  | "cross-branded"
  | "cross-texture";

interface PageHeroProps {
  title: string;
  description?: string;
  background?: PageHeroBackground;
  children?: ReactNode;
}

export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <InnerPageHero title={title} subtitle={description}>
      {children}
    </InnerPageHero>
  );
}

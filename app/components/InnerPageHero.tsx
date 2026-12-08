import type { ReactNode } from "react";
import OptimizedBackground from "./OptimizedBackground";
import { BrandMark } from "./Logo";

type HeroBackground = "inner" | "about" | "inner-logo";

interface InnerPageHeroProps {
  title: string;
  subtitle?: string;
  background?: HeroBackground;
  ariaLabel?: string;
  children?: ReactNode;
  minHeightClassName?: string;
  /** Small uppercase gold label rendered between the lockup and the title. */
  eyebrow?: string;
}

const heroTexture = "/brand/curated/bg/green-watermark-tall.png";

const backgroundMap: Record<
  HeroBackground,
  {
    overlayClassName: string;
    titleClassName: string;
    subtitleClassName: string;
  }
> = {
  inner: {
    overlayClassName: "bg-gradient-to-b from-brand-primary/92 via-brand-primary/94 to-brand-primary/96",
    titleClassName: "text-white",
    subtitleClassName: "text-white/95",
  },
  about: {
    overlayClassName: "bg-gradient-to-b from-brand-primary/92 via-brand-primary/94 to-brand-primary/96",
    titleClassName: "text-white",
    subtitleClassName: "text-white/95",
  },
  "inner-logo": {
    overlayClassName: "bg-gradient-to-b from-brand-primary/92 via-brand-primary/94 to-brand-primary/96",
    titleClassName: "text-white",
    subtitleClassName: "text-white/95",
  },
};

export default function InnerPageHero({
  title,
  subtitle,
  background = "inner",
  ariaLabel,
  children,
  minHeightClassName = "min-h-[28vh] md:min-h-[36vh]",
  eyebrow,
}: InnerPageHeroProps) {
  const backgroundConfig = backgroundMap[background];

  return (
    <section
      className={`relative brand-hero-banner w-full ${minHeightClassName} animate-fade-in-up flex items-end isolate`}
      aria-label={ariaLabel ?? title}
    >
      <OptimizedBackground src={heroTexture} className="absolute inset-0 bg-cover bg-center pointer-events-none" />

      <div className={`absolute inset-0 ${backgroundConfig.overlayClassName}`} />

      {/* Subtle radial highlight for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(123,163,144,0.12)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 w-full pb-12 pt-24 md:pb-14 md:pt-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex justify-center mb-3">
              <BrandMark theme="dark" size={44} />
            </div>

            {eyebrow && (
              <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-brand-gold-light/95 font-semibold mb-3">
                {eyebrow}
              </p>
            )}

            <h1
              className={`text-[clamp(2rem,6vw,3.5rem)] font-bold font-heading leading-tight text-balance ${backgroundConfig.titleClassName}`}
            >
              {title}
            </h1>

            {subtitle && (
              <p
                className={`mt-3 text-base md:text-lg max-w-2xl mx-auto leading-relaxed text-pretty ${backgroundConfig.subtitleClassName}`}
              >
                {subtitle}
              </p>
            )}

            {children && <div className="mt-6 md:mt-7">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

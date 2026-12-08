import type { ReactNode } from "react";
import OptimizedBackground from "./OptimizedBackground";
import { ParallaxLayer, StoneMark } from "./motion/premium";
import { Eyebrow } from "./premium";

type HeroBackground = "inner" | "about" | "inner-logo";

interface InnerPageHeroProps {
  title: string;
  subtitle?: string;
  /** Kept for existing callers; every inner hero now uses the sanctuary surface. */
  background?: HeroBackground;
  ariaLabel?: string;
  children?: ReactNode;
  minHeightClassName?: string;
  /** Small uppercase gold label above the title. */
  eyebrow?: string;
}

const heroTexture = "/brand/curated/bg/green-watermark-tall.png";

export default function InnerPageHero({
  title,
  subtitle,
  ariaLabel,
  children,
  minHeightClassName = "min-h-[40vh] md:min-h-[48vh]",
  eyebrow,
}: InnerPageHeroProps) {
  return (
    <section
      data-header-overlay=""
      aria-label={ariaLabel ?? title}
      className={`surface-sanctuary hero-curve hero-under-header relative isolate flex w-full items-end overflow-hidden ${minHeightClassName}`}
    >
      <OptimizedBackground
        src={heroTexture}
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
      />
      <div aria-hidden="true" className="gold-glow -left-[20%] -top-[60%] opacity-70" />

      <ParallaxLayer
        max={32}
        className="pointer-events-none absolute -bottom-6 right-[6%] hidden w-[220px] opacity-[0.14] md:block lg:w-[260px]"
      >
        <StoneMark size="compact" />
      </ParallaxLayer>

      <div className="relative z-10 w-full pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
            {eyebrow && (
              <Eyebrow tone="gold-light" align="center" className="mb-5 md:justify-start">
                {eyebrow}
              </Eyebrow>
            )}

            <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.04] text-white text-balance">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 text-pretty md:text-lg">
                {subtitle}
              </p>
            )}

            {children && <div className="mt-7">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

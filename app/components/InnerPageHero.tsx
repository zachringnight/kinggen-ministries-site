import type { ReactNode } from "react";
import { BrandMark } from "./Logo";
import { Eyebrow } from "./premium";

interface InnerPageHeroProps {
  title: string;
  subtitle?: string;
  ariaLabel?: string;
  children?: ReactNode;
  minHeightClassName?: string;
  /** Small uppercase gold label above the title. */
  eyebrow?: string;
}

export default function InnerPageHero({
  title,
  subtitle,
  ariaLabel,
  children,
  minHeightClassName = "min-h-[16rem] md:min-h-[21rem]",
  eyebrow,
}: InnerPageHeroProps) {
  return (
    <section
      data-header-overlay=""
      aria-label={ariaLabel ?? title}
      className={`surface-sanctuary hero-curve hero-under-header relative isolate flex w-full items-center overflow-hidden ${minHeightClassName}`}
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-[minmax(0,1fr)_8rem] md:pb-20 md:pt-14">
        <div className="phone-intro max-w-3xl">
          {eyebrow && (
            <Eyebrow tone="gold-light" className="mb-4">
              {eyebrow}
            </Eyebrow>
          )}

          <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.04] text-white text-balance">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 text-pretty md:text-lg">{subtitle}</p>
          )}

          {children && <div className="mt-7">{children}</div>}
        </div>
        <BrandMark size={112} alt="" className="hidden justify-self-center opacity-80 md:inline-flex" />
      </div>
    </section>
  );
}

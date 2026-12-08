import { siteConfig } from "../../config/site";
import { homeContent } from "../../content";
import Button from "../Button";
import { ArrowRightIcon, HeartIcon } from "../Icons";
import OptimizedBackground from "../OptimizedBackground";
import { StoneMark } from "../motion/premium";
import { AccentHeadline, Eyebrow } from "../premium";

interface HomeHeroProps {
  referralsOpen: boolean;
}

export default function HomeHero({ referralsOpen }: HomeHeroProps) {
  const headline = referralsOpen ? homeContent.hero.headline : "Free Gospel-centered counseling for women.";
  const subtitle = referralsOpen ? homeContent.hero.subheadline : siteConfig.serviceAvailability.notice;

  return (
    <section
      data-header-overlay=""
      aria-label="KingGen Ministries - Gospel-centered counseling for women"
      className="surface-sanctuary hero-curve hero-under-header relative isolate overflow-hidden lg:min-h-[88svh]"
    >
      <OptimizedBackground
        src="/brand/curated/bg/green-watermark-tall.png"
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity pointer-events-none"
      />
      <div aria-hidden="true" className="gold-glow -left-[18%] -top-[30%] opacity-70" />
      <div aria-hidden="true" className="gold-glow -right-[10%] top-[10%] hidden lg:block" />

      <div className="relative z-10 container mx-auto grid items-center gap-8 px-5 pb-24 pt-8 sm:px-6 sm:pb-28 lg:min-h-[calc(88svh-var(--header-h))] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12 lg:px-8 lg:pb-36 lg:pt-10">
        <div className="text-center lg:text-left">
          <StoneMark size="compact" animate className="mx-auto mb-5 w-[78px] sm:w-[92px] lg:hidden" />
          <Eyebrow tone="gold-light" align="center" className="lg:justify-start">
            {homeContent.hero.eyebrow}
          </Eyebrow>
          <AccentHeadline
            text={headline}
            accent="for women"
            lines
            className="mt-5 font-heading text-[2.6rem] font-semibold leading-[1.04] text-white text-balance sm:text-6xl lg:text-[5.25rem] lg:leading-[1.02]"
          />
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 text-pretty sm:text-lg lg:mx-0">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button
              href={referralsOpen ? "/for-referrers" : "/get-support"}
              variant="gold"
              size="lg"
              className="w-full max-w-xs sm:w-auto"
              icon={<ArrowRightIcon className="h-5 w-5" />}
              iconPosition="right"
            >
              {referralsOpen ? homeContent.hero.ctaPrimary : "Client Information"}
            </Button>
            <Button
              href="/donate"
              variant="outline-white"
              size="lg"
              className="w-full max-w-xs border border-brand-gold-light/45 bg-white/[0.06] backdrop-blur-sm sm:w-auto"
              icon={<HeartIcon className="h-5 w-5" />}
            >
              {homeContent.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="relative hidden justify-center lg:flex">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[118%] w-[118%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-gold-light/30"
          />
          <StoneMark size="hero" animate className="w-[min(320px,26vw)]" />
        </div>
      </div>
    </section>
  );
}

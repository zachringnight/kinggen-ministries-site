import Image from "next/image";
import { siteConfig } from "../../config/site";
import { homeContent } from "../../content";
import Button from "../Button";
import { ArrowRightIcon, HeartIcon } from "../Icons";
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
      className="surface-sanctuary hero-curve hero-under-header relative isolate overflow-hidden"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-24 pt-14 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,0.55fr)] sm:gap-6 sm:px-6 sm:pb-28 sm:pt-14 lg:px-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-16 lg:pb-32 lg:pt-16">
        <div className="phone-intro max-w-3xl">
          <Eyebrow tone="gold-light">{homeContent.hero.eyebrow}</Eyebrow>
          <AccentHeadline
            text={headline}
            accent="for women"
            className="mt-5 font-heading text-[clamp(2.75rem,5.6vw,4.8rem)] font-semibold tracking-tight hyphens-none leading-[1.03] text-white text-balance"
          />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 text-pretty sm:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={referralsOpen ? "/for-referrers" : "/get-support"}
              variant="gold"
              size="lg"
              className="w-full sm:w-auto"
              icon={<ArrowRightIcon className="h-5 w-5" />}
              iconPosition="right"
            >
              {referralsOpen ? homeContent.hero.ctaPrimary : "Client Information"}
            </Button>
            <Button
              href="/donate"
              variant="outline-white"
              size="lg"
              className="w-full border border-brand-gold-light/45 bg-white/[0.06] backdrop-blur-sm sm:w-auto"
              icon={<HeartIcon className="h-5 w-5" />}
            >
              {homeContent.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="brand-arch mx-auto hidden w-full max-w-[22rem] justify-items-center sm:grid">
          <Image
            src="/brand/curated/logo/stacked-original.webp"
            alt="KingGen Ministries, Christian Counseling for Women"
            width={698}
            height={1252}
            sizes="(max-width: 1023px) 18vw, 180px"
            className="h-auto w-[51%] object-contain"
          />
        </div>
      </div>
    </section>
  );
}

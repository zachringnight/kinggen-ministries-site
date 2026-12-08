import Link from "next/link";
import { siteConfig } from "./config/site";
import {
  Section,
  Button,
  HeartIcon,
  ArrowRightIcon,
  ShieldIcon,
  CrossIcon,
  InstagramIcon,
  ImpactCounterSection,
  BrandLockup,
  Reveal,
  stagger,
  Eyebrow,
  GlassPanel,
  PaperPanel,
  BentoGrid,
  BentoItem,
} from "./components";
import { homeContent } from "./content";
import { HomeHero, InstagramFan, TrustStrip } from "./components/home";

const referralsOpen = siteConfig.serviceAvailability.acceptingExternalReferrals;

const services = [
  { icon: HeartIcon, ...homeContent.services.items[0] },
  { icon: ShieldIcon, ...homeContent.services.items[1] },
  { icon: CrossIcon, ...homeContent.services.items[2] },
];

function GoldArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2.5 font-bold text-brand-primary transition-colors hover:text-brand-primary-dark"
    >
      {children}
      <ArrowRightIcon className="h-5 w-5 text-brand-gold transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

function IconRing({ icon: Icon, dark = false }: { icon: typeof HeartIcon; dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-[1.5px] shadow-[0_0_24px_rgba(196,151,59,0.35)] ${
        dark ? "bg-white/[0.08] ring-brand-gold-light/60" : "bg-brand-primary ring-brand-gold-light"
      }`}
    >
      <Icon className="h-6 w-6 text-brand-gold-light" />
    </span>
  );
}

export default function Home() {
  const [featured, ...others] = services;

  return (
    <>
      <HomeHero referralsOpen={referralsOpen} />
      <TrustStrip items={homeContent.hero.trustBadges.slice(0, 3)} />

      {/* About */}
      <Section variant="paper" padding="xl" className="pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 font-heading text-5xl font-semibold leading-[1.02] text-text-primary md:text-6xl">
              {homeContent.about.title}
            </h2>
            <div className="mt-6">
              <GoldArrowLink href="/about">Read our story</GoldArrowLink>
            </div>
          </Reveal>
          <Reveal delay={stagger(1)} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-2 -top-14 font-heading text-[9rem] leading-none text-brand-gold/45 md:-top-16"
            >
              &ldquo;
            </span>
            <p className="relative pt-10 font-heading text-2xl italic md:pt-0 leading-[1.4] text-text-primary text-pretty md:text-[2.1rem]">
              {homeContent.about.subtitle}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Services */}
      <Section variant="paper" padding="xl" className="pt-4 md:pt-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow>What we offer</Eyebrow>
            <h2 className="mt-5 font-heading text-5xl font-semibold text-text-primary md:text-6xl">
              {homeContent.services.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-secondary text-pretty">
              {referralsOpen
                ? homeContent.services.subtitle
                : "Gospel-centered clinical pastoral counseling for women referred through participating churches and ministries."}
            </p>
          </Reveal>
          <Reveal delay={stagger(1)}>
            <Button
              href="/services"
              variant="outline"
              icon={<ArrowRightIcon className="h-5 w-5 text-brand-gold" />}
              iconPosition="right"
            >
              View all services
            </Button>
          </Reveal>
        </div>

        <BentoGrid>
          <BentoItem span="feature">
            <Reveal className="h-full">
              <article className="surface-sanctuary relative isolate flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[2rem] p-8 shadow-[0_40px_70px_-30px_rgba(18,30,18,0.55)] md:min-h-[32rem] md:p-12">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[url('/brand/curated/bg/green-watermark-tall.png')] bg-cover bg-center opacity-35 mix-blend-luminosity"
                />
                <div aria-hidden="true" className="gold-glow -right-[20%] -top-[40%] -z-10" />
                <div className="flex items-start justify-between">
                  <IconRing icon={featured.icon} dark />
                  <span aria-hidden="true" className="font-heading text-5xl text-brand-gold-light/80">
                    01
                  </span>
                </div>
                <div className="mt-auto pt-16">
                  <h3 className="font-heading text-4xl font-semibold leading-[1.02] text-white md:text-5xl">
                    {featured.title}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90">{featured.description}</p>
                </div>
              </article>
            </Reveal>
          </BentoItem>
          {others.map((service, index) => (
            <BentoItem key={service.title}>
              <Reveal delay={stagger(index + 1)} className="h-full">
                <PaperPanel as="article" interactive className="flex h-full gap-5 p-7 md:p-8">
                  <IconRing icon={service.icon} />
                  <div className="min-w-0 pr-8">
                    <h3 className="font-heading text-3xl font-semibold leading-tight text-text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-text-secondary">{service.description}</p>
                  </div>
                  <span aria-hidden="true" className="absolute right-6 top-5 font-heading text-2xl text-brand-gold/70">
                    0{index + 2}
                  </span>
                </PaperPanel>
              </Reveal>
            </BentoItem>
          ))}
        </BentoGrid>
      </Section>

      {/* Impact */}
      <Section variant="sanctuary" glow="left" padding="xl">
        <Reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow tone="gold-light" align="center">
            {homeContent.impact.title}
          </Eyebrow>
          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-semibold leading-tight text-white text-balance md:text-5xl">
            {referralsOpen
              ? homeContent.impact.subtitle
              : "Sustaining compassionate, Gospel-centered care for the women KingGen serves."}
          </h2>
        </Reveal>
        <ImpactCounterSection
          stats={homeContent.impactStats.slice(0, 3)}
          tone="gold"
          className="mx-auto mt-12 max-w-4xl md:mt-16"
        />
      </Section>

      {/* Instagram */}
      <Section variant="paper" padding="xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal className="min-w-0">
            <Eyebrow>@kinggenministries</Eyebrow>
            <h2 className="mt-5 font-heading text-5xl font-semibold leading-[1.02] text-text-primary md:text-6xl">
              Encouragement on Instagram
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-text-secondary">
              Follow @kinggenministries for Scripture, prayer, mental health encouragement, and ministry updates.
            </p>
            <div className="mt-7">
              <Button
                href={siteConfig.social.instagram}
                variant="primary"
                external
                icon={<InstagramIcon className="h-5 w-5" />}
              >
                Follow @kinggenministries
              </Button>
            </div>
          </Reveal>
          <Reveal delay={stagger(1)} className="min-w-0">
            <InstagramFan highlights={siteConfig.social.instagramHighlights} />
          </Reveal>
        </div>
      </Section>

      {/* Speaker */}
      <Section variant="paper" padding="lg" className="pt-0 md:pt-0">
        <Reveal>
          <PaperPanel
            accent="none"
            className="gold-frame grid overflow-hidden md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)]"
          >
            <div className="surface-sanctuary relative isolate flex items-center justify-center overflow-hidden px-8 py-12">
              <div aria-hidden="true" className="gold-glow -top-1/4 left-1/2 -translate-x-1/2 -z-10" />
              <BrandLockup theme="dark" size="md" className="max-w-[220px]" />
            </div>
            <div className="px-7 py-10 md:px-12 md:py-14">
              <Eyebrow>Speaking</Eyebrow>
              <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary md:text-5xl">
                {homeContent.speaker.title}
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-secondary">{homeContent.speaker.body}</p>
              <div className="mt-5">
                <GoldArrowLink href="/about#speaking">See speaking topics</GoldArrowLink>
              </div>
            </div>
          </PaperPanel>
        </Reveal>
      </Section>

      {/* Donate: overlaps into the footer */}
      <div className="surface-paper px-4 pb-0 pt-6 md:pt-10">
        <div data-overlap-footer="" className="relative z-20 mx-auto -mb-24 max-w-5xl md:-mb-28">
          <Reveal>
            <div className="surface-sanctuary relative isolate overflow-hidden rounded-[2rem] border border-brand-gold-light/40 shadow-[0_40px_80px_-30px_rgba(8,15,8,0.6)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[url('/brand/curated/bg/green-watermark-tall.png')] bg-cover bg-center opacity-30 mix-blend-luminosity"
              />
              <div aria-hidden="true" className="gold-glow left-1/2 -top-[70%] -translate-x-1/2 -z-10" />
              <GlassPanel className="m-0 rounded-none border-0 bg-transparent px-6 py-12 text-center shadow-none backdrop-blur-0 md:px-16 md:py-14">
                <Eyebrow tone="gold-light" align="center">
                  {homeContent.hero.ctaSecondary}
                </Eyebrow>
                <h2 className="mt-5 font-heading text-4xl font-semibold text-white text-balance md:text-5xl">
                  {referralsOpen ? homeContent.commitment.title : "Help sustain care for women in need"}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
                  {referralsOpen
                    ? homeContent.commitment.body1
                    : "Your tax-deductible gift helps KingGen Ministries provide no-cost, Gospel-centered counseling to women referred through participating churches and ministries."}
                </p>
                <p className="mt-3 text-white/85">
                  <strong>EIN:</strong> {siteConfig.ein}
                </p>
                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button href="/donate" variant="gold" size="lg" icon={<HeartIcon className="h-5 w-5" />}>
                    Donate now
                  </Button>
                  <Button
                    href="/for-grant-writers"
                    variant="outline-white"
                    size="lg"
                    className="border border-brand-gold-light/45 bg-white/[0.06]"
                  >
                    Grant information
                  </Button>
                </div>
              </GlassPanel>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}

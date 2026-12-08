import {
  Section,
  Button,
  CheckCircleIcon,
  ArrowRightIcon,
  CrossIcon,
  InnerPageHero,
  Reveal,
  stagger,
  Eyebrow,
  GlassPanel,
  PaperPanel,
} from "../components";
import { aboutContent } from "../content";
import { siteConfig } from "../config/site";

const referralsOpen = siteConfig.serviceAvailability.acceptingExternalReferrals;

export default function AboutPage() {
  return (
    <>
      <InnerPageHero
        title={aboutContent.hero.title}
        subtitle={
          referralsOpen
            ? aboutContent.hero.subtitle
            : "A Gospel-centered counseling ministry serving women referred through participating churches and ministries."
        }
        background="about"
        ariaLabel="About KingGen Ministries"
        eyebrow="Our Story & Approach"
      />

      {/* Mission as a pull quote, same treatment as Home. */}
      <Section variant="paper" padding="xl" className="pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 font-heading text-5xl font-semibold leading-[1.02] text-text-primary md:text-6xl">
              {aboutContent.mission.title}
            </h2>
          </Reveal>
          <Reveal delay={stagger(1)} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-2 -top-14 font-heading text-[9rem] leading-none text-brand-gold/45 md:-top-16"
            >
              &ldquo;
            </span>
            <p className="relative pt-10 font-heading text-2xl italic leading-[1.4] text-text-primary text-pretty md:pt-0 md:text-[2.1rem]">
              {aboutContent.mission.body}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Heart and approach: split on sanctuary, expectations as glass cards. */}
      <Section variant="sanctuary" glow="left" padding="xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow tone="gold-light">Our heart</Eyebrow>
            <h2 className="mt-5 font-heading text-5xl font-semibold leading-[1.02] text-white md:text-6xl">
              {aboutContent.approach.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 text-pretty">
              {aboutContent.approach.body}
            </p>
          </Reveal>
          <div className="min-w-0">
            <Reveal delay={stagger(1)}>
              <p className="font-heading text-2xl italic text-brand-gold-light">
                {aboutContent.approach.expectationsLabel}
              </p>
            </Reveal>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {aboutContent.approach.expectations.map((item, i) => (
                <Reveal as="li" key={item} delay={stagger(i + 1)}>
                  <GlassPanel className="flex h-full items-center gap-3 rounded-2xl p-5">
                    <CheckCircleIcon className="h-5 w-5 shrink-0 text-brand-gold-light" />
                    <span className="text-white">{item}</span>
                  </GlassPanel>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section variant="paper" padding="lg">
        <Reveal>
          <PaperPanel accent="corner" className="mx-auto max-w-3xl p-8 text-center md:p-12">
            <CrossIcon className="mx-auto h-6 w-6 text-brand-gold" strokeWidth={1.5} />
            <h2 className="mt-4 font-heading text-3xl font-semibold text-text-primary text-balance md:text-4xl">
              {referralsOpen ? aboutContent.referrers.title : siteConfig.serviceAvailability.referralPolicy.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
              {referralsOpen ? aboutContent.referrers.subtitle : siteConfig.serviceAvailability.notice}
            </p>
            <div className="mt-7">
              <Button
                href={referralsOpen ? "/for-referrers" : "/get-support"}
                variant="primary"
                icon={<ArrowRightIcon className="h-5 w-5" />}
                iconPosition="right"
              >
                {referralsOpen ? "For Referrers" : "Client Information"}
              </Button>
            </div>
          </PaperPanel>
        </Reveal>
      </Section>

      <Section id="speaking" variant="paper" padding="xl" className="pt-4 md:pt-6">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <Eyebrow align="center">Speaking</Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary text-balance md:text-5xl">
            {aboutContent.speaking.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">{aboutContent.speaking.body}</p>
        </Reveal>

        <ul className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {aboutContent.speaking.venues.map((venue, i) => (
            <Reveal as="li" key={venue.title} delay={stagger(i)}>
              <PaperPanel accent="none" interactive className="gold-frame h-full p-7 text-center">
                <span aria-hidden="true" className="font-heading text-3xl text-brand-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-text-primary">{venue.title}</h3>
                <p className="mt-2 leading-relaxed text-text-secondary">{venue.description}</p>
              </PaperPanel>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}

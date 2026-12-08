import { siteConfig } from "../config/site";
import { donateContent } from "../content";
import {
  Section,
  Button,
  HeartIcon,
  CheckCircleIcon,
  InnerPageHero,
  Reveal,
  stagger,
  Eyebrow,
  GlassPanel,
  PaperPanel,
  BentoGrid,
  BentoItem,
} from "../components";

const referralsOpen = siteConfig.serviceAvailability.acceptingExternalReferrals;
const currentCommunityImpactPoints = [
  "Provides no-cost counseling for women referred through participating churches and ministries",
  "Supports confidential client care and essential operating costs",
  "Funds training and ministry resources",
  "Helps sustain the care KingGen Ministries provides today",
];

export default function DonatePage() {
  const impactPoints = referralsOpen ? donateContent.impact.points : currentCommunityImpactPoints;

  return (
    <>
      <InnerPageHero
        title={donateContent.hero.title}
        subtitle={
          referralsOpen
            ? donateContent.hero.subtitle
            : "Every gift helps sustain no-cost counseling for women referred through participating churches and ministries."
        }
        ariaLabel="Help Keep Counseling Free"
        eyebrow="Support Free Counseling"
      >
        <Button
          href={siteConfig.paypalUrl}
          variant="gold"
          size="lg"
          icon={<HeartIcon className="h-5 w-5" />}
          className="shadow-[0_0_40px_rgba(196,151,59,0.45)]"
        >
          Donate via PayPal
        </Button>
      </InnerPageHero>

      <Section variant="paper" padding="xl">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <Eyebrow align="center">Your impact</Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary text-balance md:text-5xl">
            {donateContent.impact.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">
            {referralsOpen
              ? donateContent.impact.subtitle
              : "Your donation supports Gospel-centered counseling and the resources needed to care for the women KingGen serves."}
          </p>
        </Reveal>

        <BentoGrid className="mx-auto max-w-5xl">
          {impactPoints.map((point, i) => (
            <BentoItem key={point} span="wide">
              <Reveal delay={stagger(i)} className="h-full">
                {i === 0 ? (
                  <div className="surface-sanctuary relative isolate flex h-full items-start gap-4 overflow-hidden rounded-[1.75rem] p-7 shadow-[0_30px_60px_-30px_rgba(18,30,18,0.55)] md:p-8">
                    <div aria-hidden="true" className="gold-glow -right-1/3 -top-full -z-10" />
                    <CheckCircleIcon className="mt-1 h-6 w-6 shrink-0 text-brand-gold-light" />
                    <p className="font-heading text-2xl leading-snug text-white">{point}</p>
                  </div>
                ) : (
                  <PaperPanel className="flex h-full items-start gap-4 p-7 md:p-8">
                    <CheckCircleIcon className="mt-1 h-6 w-6 shrink-0 text-brand-gold-dark" />
                    <p className="font-heading text-2xl leading-snug text-text-primary">{point}</p>
                  </PaperPanel>
                )}
              </Reveal>
            </BentoItem>
          ))}
        </BentoGrid>
      </Section>

      <Section variant="sanctuary" glow="left" padding="xl">
        <Reveal className="mb-10 text-center md:mb-12">
          <Eyebrow tone="gold-light" align="center">
            Give
          </Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-white md:text-5xl">
            {donateContent.waysToGive.title}
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <Reveal delay={stagger(1)} className="h-full">
            <GlassPanel className="flex h-full flex-col p-7 md:p-9">
              <h3 className="font-heading text-3xl font-semibold text-white">
                {donateContent.waysToGive.online.title}
              </h3>
              <p className="mb-6 mt-3 flex-grow text-white/90">{donateContent.waysToGive.online.body}</p>
              <Button
                href={siteConfig.paypalUrl}
                variant="white"
                size="lg"
                fullWidth
                icon={<HeartIcon className="h-5 w-5" />}
              >
                Donate via PayPal
              </Button>
            </GlassPanel>
          </Reveal>

          <Reveal delay={stagger(2)} className="h-full">
            <GlassPanel className="flex h-full flex-col p-7 md:p-9">
              <h3 className="font-heading text-3xl font-semibold text-white">{donateContent.waysToGive.mail.title}</h3>
              <p className="mb-4 mt-3 text-white/90">{donateContent.waysToGive.mail.body}</p>
              <div className="rounded-2xl border border-brand-gold-light/30 bg-white/[0.06] p-5">
                <p className="font-semibold text-white">KingGen Ministries</p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-white/90">
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.line3}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </address>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand-gold-light underline-offset-4 hover:underline"
                >
                  View on Google Maps
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </GlassPanel>
          </Reveal>
        </div>
      </Section>

      <Section variant="paper" padding="lg">
        <Reveal>
          <PaperPanel accent="corner" className="mx-auto max-w-3xl p-8 text-center md:p-10">
            <h2 className="font-heading text-3xl font-semibold text-text-primary">{donateContent.taxInfo.title}</h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              KingGen Ministries is a <strong>501(c)(3)</strong> nonprofit organization.{" "}
              {donateContent.taxInfo.body.replace(
                /^KingGen Ministries is a 501\(c\)\(3\) nonprofit organization\.\s*/,
                "",
              )}
            </p>
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-text-muted">EIN</p>
            <p className="mt-1 font-heading text-4xl font-semibold text-brand-gold-dark">{siteConfig.ein}</p>
          </PaperPanel>
        </Reveal>
      </Section>

      <Section variant="sanctuary" glow="right" padding="xl">
        <Reveal>
          <GlassPanel className="mx-auto max-w-2xl p-8 text-center md:p-12">
            <h2 className="font-heading text-4xl font-semibold text-white">{donateContent.cta.title}</h2>
            <p className="mb-8 mt-4 text-lg text-white/90">
              {referralsOpen
                ? donateContent.cta.subtitle
                : "Your support helps sustain care for women referred through participating churches and ministries."}
            </p>
            <Button href={siteConfig.paypalUrl} variant="gold" size="lg" icon={<HeartIcon className="h-5 w-5" />}>
              Donate now
            </Button>
          </GlassPanel>
        </Reveal>
      </Section>
    </>
  );
}

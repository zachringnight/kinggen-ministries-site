import { pageMetadata } from "../config/page-metadata";
import {
  Section,
  Button,
  CheckCircleIcon,
  ShieldIcon,
  ArrowRightIcon,
  PhoneIcon,
  CrossIcon,
  InnerPageHero,
  ServiceAvailabilityCard,
  Reveal,
  stagger,
  Eyebrow,
  PaperPanel,
  GlassPanel,
} from "../components";
import { getSupportContent } from "../content";
import { siteConfig } from "../config/site";

export const metadata = pageMetadata("/get-support", {
  title: "Client Information",
  description: siteConfig.serviceAvailability.acceptingExternalReferrals
    ? "Guidance for women and trusted referrers on how to begin care with KingGen Ministries."
    : `Counseling information and crisis resources from KingGen Ministries. ${siteConfig.serviceAvailability.notice}`,
});

const referralsOpen = siteConfig.serviceAvailability.acceptingExternalReferrals;

export default function GetSupport() {
  return (
    <>
      <InnerPageHero
        title={getSupportContent.hero.title}
        subtitle={
          referralsOpen ? getSupportContent.hero.subtitle : "Counseling information and crisis resources for women."
        }
        ariaLabel="Information for Clients"
        eyebrow="Care and resources"
      />

      {/* Crisis band: always the first thing after the hero. */}
      <section aria-label="Crisis resources" className="relative z-10 -mt-10 px-4 md:-mt-14">
        <div className="surface-sanctuary relative isolate mx-auto max-w-4xl overflow-hidden rounded-[1.75rem] border border-brand-gold-light/40 px-6 py-5 shadow-[0_30px_60px_-30px_rgba(8,15,8,0.65)] md:px-10 md:py-6">
          <div aria-hidden="true" className="gold-glow -left-1/4 -top-full -z-10" />
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
            <p className="text-white/95 text-balance">
              <strong className="mr-1.5 font-heading text-xl font-semibold text-brand-gold-light">In crisis?</strong>
              Call or text 988, the Suicide &amp; Crisis Lifeline.
            </p>
            <span className="inline-flex shrink-0 gap-2.5">
              {getSupportContent.crisis.actions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  className="inline-flex min-h-11 items-center rounded-full bg-white/[0.08] px-5 font-semibold text-white ring-1 ring-brand-gold-light/60 transition-colors hover:bg-white/[0.16]"
                >
                  {action.label}
                </a>
              ))}
            </span>
          </div>
        </div>
      </section>

      {!referralsOpen && (
        <Section variant="paper" padding="lg" className="pt-14 md:pt-20">
          <Reveal>
            <ServiceAvailabilityCard />
          </Reveal>
        </Section>
      )}

      <Section variant="paper" padding="lg" className={referralsOpen ? "pt-14 md:pt-20" : "pt-0 md:pt-0"}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-2xl italic leading-[1.45] text-text-primary text-pretty md:text-3xl">
            {getSupportContent.intro}
          </p>
        </Reveal>
      </Section>

      {/* What to expect: heading left, reasons right. */}
      <Section variant="sanctuary" glow="right" padding="xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <Eyebrow tone="gold-light">Your first steps</Eyebrow>
            <h2 className="mt-5 font-heading text-5xl font-semibold leading-[1.02] text-white md:text-6xl">
              {getSupportContent.whatToExpect.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 text-pretty">
              {getSupportContent.whatToExpect.subtitle}
            </p>
          </Reveal>
          <div className="min-w-0">
            <Reveal delay={stagger(1)}>
              <h3 className="font-heading text-3xl font-semibold text-white text-balance">
                {getSupportContent.reasons.title}
              </h3>
              <p className="mt-2 text-white/85">
                {referralsOpen
                  ? getSupportContent.reasons.subtitle
                  : "Women seek counseling for many reasons, including:"}
              </p>
            </Reveal>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {getSupportContent.reasons.items.map((reason, i) => (
                <Reveal as="li" key={reason} delay={stagger(i + 1)}>
                  <PaperPanel accent="none" className="flex h-full items-start gap-3 rounded-2xl p-4">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-dark" />
                    <span className="text-text-primary">{reason}</span>
                  </PaperPanel>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {referralsOpen && (
        <Section variant="paper" padding="xl">
          <Reveal className="mb-10 text-center">
            <Eyebrow align="center">Three steps</Eyebrow>
            <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary md:text-5xl">
              {getSupportContent.howItWorks.title}
            </h2>
          </Reveal>
          <ol className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {getSupportContent.howItWorks.steps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={stagger(i)}>
                <PaperPanel className="h-full p-7">
                  <span aria-hidden="true" className="font-heading text-5xl text-brand-gold">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-semibold text-text-primary">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-text-secondary">{step.description}</p>
                </PaperPanel>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      {/* Privacy and crisis help, side by side from md. */}
      <Section variant="paper" padding="xl">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <PaperPanel className="flex h-full flex-col gap-4 p-7 md:p-9">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary ring-[1.5px] ring-brand-gold-light"
              >
                <ShieldIcon className="h-6 w-6 text-brand-gold-light" />
              </span>
              <h2 className="font-heading text-3xl font-semibold text-text-primary">
                {getSupportContent.privacy.title}
              </h2>
              <p className="leading-relaxed text-text-secondary">{getSupportContent.privacy.body}</p>
              <p className="mt-auto border-t border-brand-gold/30 pt-4 text-sm text-text-muted">
                {referralsOpen
                  ? getSupportContent.privacy.note
                  : "Your care and personal information are handled privately and respectfully."}
              </p>
            </PaperPanel>
          </Reveal>
          <Reveal delay={stagger(1)} className="h-full">
            <PaperPanel accent="corner" className="flex h-full flex-col items-center p-7 text-center md:p-9">
              <CrossIcon className="h-7 w-7 text-brand-gold" strokeWidth={1.5} />
              <h2 className="mt-4 font-heading text-3xl font-semibold text-text-primary">
                {getSupportContent.crisis.title}
              </h2>
              <p className="mt-3 leading-relaxed text-text-secondary">{getSupportContent.crisis.body}</p>
              <p className="mt-4 text-sm font-semibold text-text-primary">988 Suicide &amp; Crisis Lifeline</p>
              <div className="mt-5 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
                {getSupportContent.crisis.actions.map((action, index) => (
                  <Button
                    key={action.href}
                    href={action.href}
                    variant={index === 0 ? "primary" : "outline"}
                    icon={index === 0 ? <PhoneIcon className="h-5 w-5" /> : undefined}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
              <p className="mt-auto pt-5 text-sm italic text-text-muted">{getSupportContent.crisis.prayerNote}</p>
            </PaperPanel>
          </Reveal>
        </div>
      </Section>

      {referralsOpen && (
        <Section variant="sanctuary" glow="left" padding="xl">
          <Reveal>
            <GlassPanel className="mx-auto max-w-3xl p-8 text-center md:p-12">
              <h2 className="font-heading text-3xl font-semibold text-white md:text-4xl">
                {getSupportContent.referrerCta.title}
              </h2>
              <p className="mt-4 text-lg text-white/90">{getSupportContent.referrerCta.subtitle}</p>
              <div className="mt-7">
                <Button
                  href="/for-referrers"
                  variant="white"
                  icon={<ArrowRightIcon className="h-5 w-5" />}
                  iconPosition="right"
                >
                  For Referrers
                </Button>
              </div>
            </GlassPanel>
          </Reveal>
        </Section>
      )}
    </>
  );
}

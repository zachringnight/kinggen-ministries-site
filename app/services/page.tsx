import { pageMetadata } from "../config/page-metadata";
import {
  Section,
  Button,
  ArrowRightIcon,
  InnerPageHero,
  HeartIcon,
  Reveal,
  stagger,
  Eyebrow,
  PaperPanel,
  GlassPanel,
  BentoGrid,
  BentoItem,
  ServiceAvailabilityCard,
  CrossIcon,
  ShieldIcon,
  UsersIcon,
  CheckCircleIcon,
} from "../components";
import { servicesContent } from "../content";
import { siteConfig } from "../config/site";

export const metadata = pageMetadata("/services", {
  title: siteConfig.serviceAvailability.referralPolicy.title,
  description: siteConfig.serviceAvailability.referralPolicy.paragraphs[0],
});

const serviceIcons = [HeartIcon, CrossIcon, ShieldIcon, UsersIcon, CheckCircleIcon, ArrowRightIcon];

// Content order is kept; spans place Individual and Trauma & Crisis as the two large dark cards.
const serviceLayout: { span: "feature" | "tall" | "side" | "default"; dark: boolean }[] = [
  { span: "feature", dark: true },
  { span: "default", dark: false },
  { span: "tall", dark: true },
  { span: "side", dark: false },
  { span: "side", dark: false },
  { span: "default", dark: false },
];

export default function ServicesPage() {
  return (
    <>
      <InnerPageHero
        title={servicesContent.hero.title}
        subtitle={
          siteConfig.serviceAvailability.acceptingExternalReferrals
            ? servicesContent.hero.subtitle
            : "Compassionate, Gospel-centered counseling at no cost for women referred through participating churches and ministries."
        }
        ariaLabel="Our Services"
        eyebrow="Our Counseling Care"
      >
        {!siteConfig.serviceAvailability.acceptingExternalReferrals && (
          <a
            className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-brand-gold-light underline-offset-4"
            href="#referrals"
          >
            How referrals work
          </a>
        )}
      </InnerPageHero>

      <Section variant="paper" padding="xl">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <Eyebrow align="center">Areas of care</Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary text-balance md:text-5xl">
            {servicesContent.intro.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">{servicesContent.intro.subtitle}</p>
        </Reveal>

        <BentoGrid className="mx-auto max-w-6xl">
          {servicesContent.services.map((service, i) => {
            const Icon = serviceIcons[i];
            const layout = serviceLayout[i] ?? { span: "default" as const, dark: false };

            return (
              <BentoItem key={service.title} span={layout.span}>
                <Reveal delay={stagger(i)} className="h-full">
                  {layout.dark ? (
                    <article className="surface-sanctuary relative isolate flex h-full md:min-h-[18rem] flex-col overflow-hidden rounded-[2rem] p-6 shadow-[0_40px_70px_-30px_rgba(18,30,18,0.55)] md:p-10">
                      <div aria-hidden="true" className="gold-glow -right-[30%] -top-[45%] -z-10" />
                      <span
                        aria-hidden="true"
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.08] ring-[1.5px] ring-brand-gold-light/60 shadow-[0_0_24px_rgba(196,151,59,0.35)]"
                      >
                        <Icon className="h-6 w-6 text-brand-gold-light" />
                      </span>
                      <div className="mt-auto pt-6 md:pt-12">
                        <h3 className="font-heading text-3xl font-semibold leading-tight text-white md:text-4xl">
                          {service.title}
                        </h3>
                        <p className="mt-3 max-w-md text-lg leading-relaxed text-white/90">{service.description}</p>
                      </div>
                    </article>
                  ) : (
                    <PaperPanel
                      as="article"
                      interactive
                      className="flex h-full flex-row items-start gap-4 p-6 md:gap-5 md:p-7"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary ring-[1.5px] ring-brand-gold-light md:h-14 md:w-14"
                      >
                        <Icon className="h-5 w-5 text-brand-gold-light md:h-6 md:w-6" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading text-2xl font-semibold leading-tight text-text-primary md:text-[1.75rem]">
                          {service.title}
                        </h3>
                        <p className="mt-2 leading-relaxed text-text-secondary">{service.description}</p>
                      </div>
                    </PaperPanel>
                  )}
                </Reveal>
              </BentoItem>
            );
          })}
        </BentoGrid>
      </Section>

      {siteConfig.serviceAvailability.acceptingExternalReferrals ? (
        <Section variant="sanctuary" glow="right" padding="xl">
          <Reveal>
            <GlassPanel className="mx-auto max-w-3xl p-8 text-center md:p-12">
              <h2 className="font-heading text-3xl font-semibold text-white md:text-4xl">
                {servicesContent.cta.title}
              </h2>
              <p className="mb-8 mt-4 text-lg text-white/90">{servicesContent.cta.subtitle}</p>
              <Button
                href="/for-referrers"
                variant="white"
                size="lg"
                icon={<ArrowRightIcon className="h-5 w-5" />}
                iconPosition="right"
              >
                Learn How to Refer
              </Button>
            </GlassPanel>
          </Reveal>
        </Section>
      ) : (
        <Section id="referrals" variant="paper" padding="xl" className="pt-0 md:pt-0">
          <Reveal>
            <ServiceAvailabilityCard showClientInformation />
          </Reveal>
        </Section>
      )}
    </>
  );
}

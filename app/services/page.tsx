import type { Metadata } from "next";
import {
  Section,
  Button,
  FadeIn,
  ArrowRightIcon,
  InnerPageHero,
  StaggerContainer,
  StaggerItem,
  HeartIcon,
  CrossIcon,
  ShieldIcon,
  UsersIcon,
  CheckCircleIcon,
} from "../components";
import { servicesContent } from "../content";
import { siteConfig } from "../config/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore KingGen Ministries counseling services, including Gospel-centered support for anxiety, grief, trauma, relationships, and spiritual growth.",
};

const referralPolicy = siteConfig.serviceAvailability.referralPolicy;

const serviceIcons = [HeartIcon, CrossIcon, ShieldIcon, UsersIcon, CheckCircleIcon, ArrowRightIcon];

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
        background="inner-logo"
        ariaLabel="Our Services"
        eyebrow="Our Counseling Care"
      />

      <Section variant="art-cream" padding="xl">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary mb-4">
              {servicesContent.intro.title}
            </h2>
            <p className="text-base sm:text-lg text-text-secondary">{servicesContent.intro.subtitle}</p>
          </div>
        </FadeIn>

        <StaggerContainer
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {servicesContent.services.map((service, i) => {
            const Icon = serviceIcons[i];

            return (
              <StaggerItem key={service.title}>
                <div className="brand-panel p-5 md:p-6 h-full flex flex-row items-start gap-4 md:flex-col md:gap-0">
                  <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl bg-brand-primary/12 flex items-center justify-center md:mb-5">
                    <Icon className="w-6 h-6 md:w-7 md:h-7 text-brand-primary" />
                  </div>
                  <div className="min-w-0 flex-grow">
                    <h3 className="text-lg md:text-xl font-bold font-heading text-text-primary mb-1.5 md:mb-3">
                      {service.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Section>

      <Section variant="cross-green" padding="xl">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center brand-panel-dark rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white mb-4">
              {siteConfig.serviceAvailability.acceptingExternalReferrals
                ? servicesContent.cta.title
                : referralPolicy.title}
            </h2>
            {siteConfig.serviceAvailability.acceptingExternalReferrals ? (
              <p className="text-base sm:text-lg text-white/95 mb-8">{servicesContent.cta.subtitle}</p>
            ) : (
              <div className="mb-8 space-y-4 text-left sm:text-center text-pretty text-base sm:text-lg text-white/95 leading-relaxed">
                {referralPolicy.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="border-t border-white/25 pt-4">
                  <strong className="text-white">{referralPolicy.noteLabel}</strong> {referralPolicy.note}
                </p>
              </div>
            )}
            {siteConfig.serviceAvailability.acceptingExternalReferrals ? (
              <Button
                href="/for-referrers"
                variant="white"
                size="lg"
                icon={<ArrowRightIcon className="w-5 h-5" />}
                iconPosition="right"
              >
                Learn How to Refer
              </Button>
            ) : (
              <Button
                href="/get-support"
                variant="white"
                size="lg"
                icon={<ArrowRightIcon className="w-5 h-5" />}
                iconPosition="right"
              >
                Client Information
              </Button>
            )}
          </div>
        </FadeIn>
      </Section>
    </>
  );
}

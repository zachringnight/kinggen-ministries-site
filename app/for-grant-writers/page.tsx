import { pageMetadata } from "../config/page-metadata";
import { siteConfig } from "../config/site";
import { forGrantWritersContent } from "../content";
import {
  Section,
  Button,
  CheckCircleIcon,
  HeartIcon,
  InnerPageHero,
  Reveal,
  stagger,
  Eyebrow,
  PaperPanel,
  BentoGrid,
  BentoItem,
  CertificatePanel,
} from "../components";

export const metadata = pageMetadata("/for-grant-writers", {
  title: "For Grant Writers",
  description:
    "Organizational information, funding priorities, and partnership context for grant writers and foundations supporting KingGen Ministries.",
});

const fundingSpans: ("wide" | "default" | "side")[] = ["side", "default", "default", "side"];

export default function ForGrantWriters() {
  const organizationFacts = [
    { label: "Organization Name", value: "KingGen Ministries", wide: true },
    { label: "Tax Status", value: "501(c)(3) Nonprofit" },
    { label: "EIN", value: siteConfig.ein },
    { label: "Location", value: "Keller, Texas" },
    { label: "Founded", value: "2023" },
    {
      label: "Service Area",
      value: siteConfig.serviceAvailability.acceptingExternalReferrals
        ? "North Texas and surrounding regions"
        : "Women referred through participating churches and ministries",
      wide: true,
    },
  ];
  const missionStatementPoints = forGrantWritersContent.missionStatement.points;

  return (
    <>
      <InnerPageHero
        title={forGrantWritersContent.hero.title}
        subtitle={forGrantWritersContent.hero.subtitle}
        ariaLabel="For Grant Writers and Foundations"
        eyebrow="Partnership"
      />

      <Section variant="paper" padding="xl">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <Eyebrow align="center">At a glance</Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary md:text-5xl">
            {forGrantWritersContent.overview.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">{forGrantWritersContent.overview.subtitle}</p>
        </Reveal>

        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {organizationFacts.map((fact, i) => (
            <Reveal
              as="li"
              key={fact.label}
              delay={stagger(i)}
              className={fact.wide ? "col-span-2 md:col-span-1" : undefined}
            >
              <PaperPanel className="h-full p-5 text-center md:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-text-muted">{fact.label}</p>
                <p className="mt-2 font-heading text-xl font-semibold leading-snug text-text-primary text-balance md:text-2xl">
                  {fact.value}
                </p>
              </PaperPanel>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section variant="sanctuary" glow="left" padding="xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <Reveal className="relative">
            <Eyebrow as="h2" tone="gold-light">
              {forGrantWritersContent.missionStatement.title}
            </Eyebrow>
            <span
              aria-hidden="true"
              className="absolute -left-2 top-4 font-heading text-[9rem] leading-none text-brand-gold-light/40"
            >
              &ldquo;
            </span>
            <blockquote className="relative mt-16 font-heading text-2xl italic leading-[1.4] text-white text-pretty md:text-[2rem]">
              {forGrantWritersContent.missionStatement.quote}
            </blockquote>
          </Reveal>
          <div className="min-w-0">
            <Reveal delay={stagger(1)}>
              <h3 className="font-heading text-3xl font-semibold text-white">
                {forGrantWritersContent.missionStatement.coreActivitiesTitle}
              </h3>
            </Reveal>
            <ul className="mt-5 space-y-3">
              {missionStatementPoints.map((point, i) => (
                <Reveal as="li" key={point} delay={stagger(i + 1)}>
                  <div className="flex items-start gap-3 border-b border-brand-gold-light/20 pb-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-light" />
                    <span className="text-white/95">{point}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section variant="paper" padding="xl">
        <Reveal className="mb-10 text-center">
          <Eyebrow align="center">Where gifts go</Eyebrow>
          <h2 className="mt-5 font-heading text-4xl font-semibold text-text-primary md:text-5xl">
            {forGrantWritersContent.fundingAreas.title}
          </h2>
        </Reveal>

        <BentoGrid className="mx-auto max-w-5xl">
          {forGrantWritersContent.fundingAreas.items.map((need, i) => (
            <BentoItem key={need.area} span={fundingSpans[i] ?? "wide"}>
              <Reveal delay={stagger(i)} className="h-full">
                <PaperPanel interactive className="h-full p-7 md:p-8">
                  <span aria-hidden="true" className="font-heading text-2xl text-brand-gold/80">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-text-primary">{need.area}</h3>
                  <p className="mt-2 leading-relaxed text-text-secondary">{need.description}</p>
                </PaperPanel>
              </Reveal>
            </BentoItem>
          ))}
        </BentoGrid>
      </Section>

      <Section variant="paper" padding="lg" className="pt-0 md:pt-0">
        <Reveal>
          <CertificatePanel title={forGrantWritersContent.taxExempt.title} headingLevel={2}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-lg leading-relaxed text-text-secondary">{forGrantWritersContent.taxExempt.body}</p>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-text-muted">
                Employer Identification Number (EIN)
              </p>
              <p className="mt-1 font-heading text-4xl font-semibold text-brand-gold-dark">{siteConfig.ein}</p>
            </div>
          </CertificatePanel>
        </Reveal>
      </Section>

      <Section variant="sanctuary" glow="right" padding="xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-4xl font-semibold text-white md:text-5xl">
            {forGrantWritersContent.contact.title}
          </h2>
          <p className="mb-8 mt-4 text-lg text-white/90">{forGrantWritersContent.contact.subtitle}</p>
          <Button href="/donate" variant="gold" size="lg" icon={<HeartIcon className="h-5 w-5" />}>
            Donate
          </Button>
          <p className="mx-auto mt-10 max-w-2xl border-t border-brand-gold-light/25 pt-6 text-sm text-white/75 md:text-base">
            {forGrantWritersContent.footnote}
          </p>
        </Reveal>
      </Section>
    </>
  );
}

import { Button, Section, CrossIcon, InnerPageHero, PaperPanel } from "./components";

export default function NotFound() {
  return (
    <>
      <InnerPageHero
        title="Page Not Found"
        subtitle="The page may have moved or no longer exists."
        background="inner"
        ariaLabel="Page Not Found"
        minHeightClassName="min-h-[32vh] md:min-h-[40vh]"
        eyebrow="404"
      />

      <Section variant="paper" padding="xl">
        <PaperPanel accent="corner" className="mx-auto max-w-2xl p-8 text-center md:p-12">
          <CrossIcon className="mx-auto h-6 w-6 text-brand-gold" strokeWidth={1.5} />
          <h2 className="mt-4 font-heading text-4xl font-semibold text-text-primary">
            We couldn&apos;t find that page
          </h2>
          <p className="mb-8 mt-4 text-lg text-text-secondary">
            The link may have changed or no longer exists. You can return home or jump to a key page below.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/" variant="primary">
              Go to homepage
            </Button>
            <Button href="/services" variant="outline">
              View services
            </Button>
          </div>
        </PaperPanel>
      </Section>
    </>
  );
}

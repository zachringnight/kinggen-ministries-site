import { pageMetadata } from "../config/page-metadata";
import { Section, PageHero, PaperPanel, Reveal } from "../components";
import { disclaimerContent } from "../content";

export const metadata = pageMetadata("/disclaimer", {
  title: "Disclaimer",
  description: "Important emergency and informational disclaimers for KingGen Ministries website visitors.",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHero title={disclaimerContent.hero.title} />

      <Section variant="paper" padding="xl">
        <Reveal>
          <PaperPanel accent="corner" className="mx-auto max-w-3xl p-7 md:p-12">
            <p className="text-lg text-text-secondary leading-relaxed mb-6">{disclaimerContent.intro}</p>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <p className="text-red-800">
                If you are in immediate danger, call <strong>911</strong> (or your local emergency number).
              </p>
              <p className="text-red-800 mt-4">
                If you are experiencing thoughts of self-harm, call or text <strong>988</strong> (United States).
              </p>
            </div>
          </PaperPanel>
        </Reveal>
      </Section>
    </>
  );
}

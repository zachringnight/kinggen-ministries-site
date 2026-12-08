import { pageMetadata } from "../config/page-metadata";
import { Section, PageHero, PaperPanel, Reveal } from "../components";
import { privacyContent } from "../content";

export const metadata = pageMetadata("/privacy", {
  title: "Privacy",
  description: "Read how KingGen Ministries handles privacy, confidentiality, and safety-related information.",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title={privacyContent.hero.title} />

      <Section variant="paper" padding="xl">
        <Reveal>
          <PaperPanel accent="corner" className="mx-auto max-w-3xl p-7 md:p-12">
            <p className="text-lg text-text-secondary leading-relaxed mb-6">{privacyContent.intro}</p>

            <ul className="space-y-4 list-none p-0">
              {/* The last point is the emergency notice, rendered below with emphasis. */}
              {privacyContent.points.slice(0, -1).map((point) => (
                <li key={point} className="flex items-start gap-3 text-text-secondary">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                  <span>{point}</span>
                </li>
              ))}
              <li className="flex items-start gap-3 border-t border-brand-gold/30 pt-4 text-text-primary">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                <span>
                  KingGen Ministries is not an emergency service. If you are in immediate danger, call{" "}
                  <strong>911</strong>. If you are experiencing thoughts of self-harm, call or text <strong>988</strong>{" "}
                  (United States).
                </span>
              </li>
            </ul>
          </PaperPanel>
        </Reveal>
      </Section>
    </>
  );
}

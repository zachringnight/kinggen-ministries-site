import type { Metadata } from "next";
import { Section, FadeIn, PageHero } from "../components";
import { privacyContent } from "../content";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Read how KingGen Ministries handles privacy, confidentiality, and safety-related information.",
};

export default function PrivacyPage() {
  return (
    <>
      {/* Hero Section with KingGen branded background */}
      <PageHero title={privacyContent.hero.title} background="kinggen-branded" />

      {/* Content Section with art */}
      <Section variant="art-cream" padding="xl">
        <FadeIn>
          <div className="max-w-3xl mx-auto prose prose-lg">
            <p className="text-lg text-text-secondary leading-relaxed mb-6">{privacyContent.intro}</p>

            <ul className="space-y-4 list-none p-0">
              {/* The last point is the emergency notice, rendered below with emphasis. */}
              {privacyContent.points.slice(0, -1).map((point) => (
                <li key={point} className="flex items-start gap-3 text-text-secondary">
                  <span className="text-brand-primary font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
              <li className="flex items-start gap-3 text-text-secondary">
                <span className="text-brand-primary font-bold">•</span>
                <span>
                  KingGen Ministries is not an emergency service. If you are in immediate danger, call{" "}
                  <strong>911</strong>. If you are experiencing thoughts of self-harm, call or text <strong>988</strong>{" "}
                  (United States).
                </span>
              </li>
            </ul>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}

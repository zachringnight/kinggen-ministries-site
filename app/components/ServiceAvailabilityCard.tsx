import { siteConfig } from "../config/site";
import Button from "./Button";

interface ServiceAvailabilityCardProps {
  showClientInformation?: boolean;
}

export default function ServiceAvailabilityCard({ showClientInformation = false }: ServiceAvailabilityCardProps) {
  const policy = siteConfig.serviceAvailability.referralPolicy;

  return (
    <div className="brand-panel max-w-3xl mx-auto p-5 sm:p-7 md:p-9 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold font-heading text-text-primary text-balance">{policy.title}</h2>
      {policy.paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-3 text-left sm:text-center text-pretty text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto"
        >
          {paragraph}
        </p>
      ))}

      <p className="mt-6 border-t border-brand-light/90 pt-4 text-left sm:text-center text-pretty text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl mx-auto">
        <strong className="text-brand-primary">{policy.noteLabel}</strong> {policy.note}
      </p>

      {showClientInformation && (
        <div className="mt-5 flex justify-center">
          <Button href="/get-support" variant="outline">
            Client Information
          </Button>
        </div>
      )}
    </div>
  );
}

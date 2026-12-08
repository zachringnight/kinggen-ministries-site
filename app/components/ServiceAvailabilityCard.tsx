import { siteConfig } from "../config/site";
import Button from "./Button";
import { ArrowRightIcon } from "./Icons";
import { CertificatePanel } from "./premium";

interface ServiceAvailabilityCardProps {
  showClientInformation?: boolean;
}

/** LeeAnn's Services & Referrals policy, verbatim, as a gold-framed certificate. */
export default function ServiceAvailabilityCard({ showClientInformation = false }: ServiceAvailabilityCardProps) {
  const policy = siteConfig.serviceAvailability.referralPolicy;

  return (
    <CertificatePanel
      title={policy.title}
      footer={
        showClientInformation && (
          <div className="flex justify-center">
            <Button
              href="/get-support"
              variant="primary"
              icon={<ArrowRightIcon className="h-5 w-5" />}
              iconPosition="right"
            >
              Client Information
            </Button>
          </div>
        )
      }
    >
      <div className="mx-auto max-w-2xl space-y-4 text-left text-base leading-relaxed text-text-secondary text-pretty sm:text-center sm:text-lg">
        {policy.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="border-t border-brand-gold/30 pt-4 text-sm sm:text-base">
          <strong className="text-brand-primary">{policy.noteLabel}</strong> {policy.note}
        </p>
      </div>
    </CertificatePanel>
  );
}

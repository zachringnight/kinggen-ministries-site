import type { ReactNode } from "react";
import { CrossIcon } from "../Icons";

interface CertificatePanelProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  headingLevel?: 2 | 3;
  className?: string;
}

export default function CertificatePanel({
  title,
  children,
  footer,
  headingLevel = 2,
  className = "",
}: CertificatePanelProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className={`paper-panel gold-frame mx-auto max-w-3xl px-6 pb-8 pt-10 sm:px-10 sm:pb-10 md:px-14 ${className}`}>
      <div data-seal aria-hidden="true" className="mb-5 flex justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-brand-gold-light ring-1 ring-brand-gold/70 shadow-[0_0_24px_rgba(196,151,59,0.35)]">
          <CrossIcon className="h-5 w-5" />
        </span>
      </div>
      <Heading className="text-center font-heading text-3xl font-semibold text-text-primary text-balance sm:text-4xl">
        {title}
      </Heading>
      <div className="mt-5">{children}</div>
      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
}

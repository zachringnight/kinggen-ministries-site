import { CheckCircleIcon } from "../Icons";

interface TrustStripProps {
  items: string[];
}

/** White strip pulled up over the curved bottom of the home hero. */
export default function TrustStrip({ items }: TrustStripProps) {
  return (
    <div className="relative z-20 -mt-14 px-4 sm:-mt-16 md:-mt-20">
      <ul className="paper-panel mx-auto flex max-w-5xl flex-col divide-y divide-brand-light/80 px-6 py-2 sm:flex-row sm:divide-x sm:divide-y-0 sm:px-4 sm:py-5">
        {items.map((item) => (
          <li key={item} className="flex flex-1 items-center gap-3 py-3 sm:justify-center sm:px-5 sm:py-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary ring-1 ring-brand-gold-light/70">
              <CheckCircleIcon className="h-4 w-4 text-brand-gold-light" />
            </span>
            <span className="text-sm font-semibold leading-snug text-text-primary sm:text-[0.95rem]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

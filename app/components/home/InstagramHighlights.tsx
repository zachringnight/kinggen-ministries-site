import Image from "next/image";
import { ExternalLinkIcon } from "../Icons";

interface Highlight {
  src: string;
  alt: string;
  title: string;
  href: string;
}

function Card({ highlight, sizes }: { highlight: Highlight; sizes: string }) {
  return (
    <a
      href={highlight.href}
      target="_blank"
      rel="noopener noreferrer"
      className="paper-panel block overflow-hidden focus-visible:outline-offset-4"
      aria-label={`${highlight.title}: open @kinggenministries on Instagram`}
    >
      <div className="relative m-2 aspect-square bg-brand-light">
        <Image src={highlight.src} alt={highlight.alt} fill className="object-contain" sizes={sizes} />
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <span className="font-semibold text-text-primary">{highlight.title}</span>
        <ExternalLinkIcon className="h-4 w-4 shrink-0 text-brand-gold-dark" />
      </div>
    </a>
  );
}

export default function InstagramHighlights({ highlights }: { highlights: Highlight[] }) {
  return (
    <>
      <div
        data-card-stack={highlights.length === 3 ? "" : undefined}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-2 py-3 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible"
      >
        {highlights.map((highlight) => (
          <div key={highlight.src} className="w-[80%] shrink-0 snap-center sm:w-auto">
            <Card highlight={highlight} sizes="(max-width: 639px) 80vw, (max-width: 1023px) 32vw, 270px" />
          </div>
        ))}
      </div>
      <p className="mt-1 text-center text-sm text-text-muted sm:hidden">Swipe to explore highlights.</p>
    </>
  );
}

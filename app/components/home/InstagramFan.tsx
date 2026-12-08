import Image from "next/image";
import { ExternalLinkIcon } from "../Icons";

interface Highlight {
  src: string;
  alt: string;
  title: string;
  href: string;
}

const fanPlacement = [
  "left-0 top-10 -rotate-[8deg]",
  "left-1/2 top-0 z-10 -translate-x-1/2",
  "right-0 top-10 rotate-[8deg]",
];

function Card({ highlight, sizes }: { highlight: Highlight; sizes: string }) {
  return (
    <a
      href={highlight.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group paper-panel panel-interactive block overflow-hidden"
      aria-label={`${highlight.title}: open @kinggenministries on Instagram`}
    >
      <div className="relative aspect-square overflow-hidden bg-brand-light">
        <Image src={highlight.src} alt={highlight.alt} fill className="object-cover" sizes={sizes} />
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <span className="font-semibold text-text-primary">{highlight.title}</span>
        <ExternalLinkIcon className="h-4 w-4 shrink-0 text-brand-gold-dark" />
      </div>
    </a>
  );
}

/** Fanned stack on large screens; the existing swipe row below that. */
export default function InstagramFan({ highlights }: { highlights: Highlight[] }) {
  return (
    <>
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:hidden">
        {highlights.map((highlight) => (
          <div key={highlight.src} className="min-w-[78vw] snap-center sm:min-w-0">
            <Card highlight={highlight} sizes="(max-width: 640px) 78vw, 33vw" />
          </div>
        ))}
      </div>
      <p className="mt-1 text-center text-sm text-text-muted sm:hidden">Swipe to explore highlights.</p>

      <div className="relative mx-auto hidden h-[440px] w-full max-w-[640px] lg:block">
        {highlights.slice(0, 3).map((highlight, index) => (
          <div
            key={highlight.src}
            className={`absolute w-[270px] transition-transform duration-300 hover:z-20 hover:rotate-0 focus-within:z-20 focus-within:rotate-0 ${fanPlacement[index]}`}
          >
            <Card highlight={highlight} sizes="270px" />
          </div>
        ))}
      </div>
    </>
  );
}

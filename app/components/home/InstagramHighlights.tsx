"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronDownIcon, ExternalLinkIcon } from "../Icons";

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
      <div className="highlight-art relative m-2 aspect-square bg-brand-light">
        <Image src={highlight.src} alt={highlight.alt} fill className="object-contain" sizes={sizes} />
      </div>
      <div className="highlight-caption flex items-center justify-between gap-2 px-3 py-3 text-sm sm:px-5 sm:py-4 sm:text-base">
        <span className="font-semibold text-text-primary">{highlight.title}</span>
        <ExternalLinkIcon className="h-4 w-4 shrink-0 text-brand-gold-dark" />
      </div>
    </a>
  );
}

export default function InstagramHighlights({ highlights }: { highlights: Highlight[] }) {
  const isFan = highlights.length === 3;
  const [active, setActive] = useState(1);
  const gesture = useRef<{ x: number; y: number; active: number } | null>(null);
  const swiped = useRef(false);
  const step = (direction: number) => setActive((index) => (index + direction + highlights.length) % highlights.length);
  const phoneFan = () => isFan && window.matchMedia("(width < 40rem)").matches;

  return (
    <>
      <div
        data-card-stack={isFan ? "" : undefined}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-2 py-3 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible"
        onPointerDown={(event) => {
          swiped.current = false;
          gesture.current = event.isPrimary && phoneFan() ? { x: event.clientX, y: event.clientY, active } : null;
        }}
        onPointerCancel={() => {
          gesture.current = null;
        }}
        onPointerUp={(event) => {
          if (!gesture.current || !event.isPrimary) return;
          const dx = event.clientX - gesture.current.x;
          const dy = event.clientY - gesture.current.y;
          if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
            swiped.current = true;
            step(dx < 0 ? 1 : -1);
          }
        }}
      >
        {highlights.map((highlight, index) => (
          <div
            key={highlight.src}
            data-front={active === index ? "" : undefined}
            className="w-[80%] shrink-0 snap-center sm:w-auto"
            onFocus={(event) => {
              if (phoneFan() && event.target.matches(":focus-visible")) setActive(index);
            }}
            onClick={(event) => {
              if (!phoneFan() || event.detail === 0) return;
              if (swiped.current || (gesture.current?.active ?? active) !== index) {
                event.preventDefault();
                if (!swiped.current) setActive(index);
              }
              gesture.current = null;
            }}
          >
            <Card highlight={highlight} sizes="(max-width: 639px) 54vw, 270px" />
          </div>
        ))}
      </div>
      {isFan ? (
        <div className="mx-auto grid max-w-xs grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 text-center text-brand-primary sm:hidden">
          <button type="button" className="fan-step" aria-label="Previous highlight" onClick={() => step(-1)}>
            <ChevronDownIcon className="h-4 w-4 rotate-90" />
          </button>
          <div role="status" aria-atomic="true">
            <p className="text-xs tabular-nums text-text-muted">
              {active + 1} of {highlights.length}
            </p>
            <p className="font-heading text-xl font-semibold leading-tight text-text-primary">
              {highlights[active].title}
            </p>
          </div>
          <button type="button" className="fan-step" aria-label="Next highlight" onClick={() => step(1)}>
            <ChevronDownIcon className="h-4 w-4 -rotate-90" />
          </button>
        </div>
      ) : (
        highlights.length > 1 && (
          <p className="mt-1 text-center text-sm text-text-muted sm:hidden">Swipe to explore highlights.</p>
        )
      )}
    </>
  );
}

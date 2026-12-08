import Image from "next/image";

interface StoneMarkProps {
  size?: "hero" | "compact";
  /** Bottom-up build, then a slow float with a breathing glow (motion-ready only). */
  animate?: boolean;
  className?: string;
}

const sizes = {
  hero: { width: 795, height: 1307, sizes: "(min-width: 1024px) 340px, 140px" },
  compact: { width: 795, height: 1307, sizes: "120px" },
} as const;

/** The original KingGen stone cairn on transparency. Decorative: every hero has its own h1. */
export default function StoneMark({ size = "hero", animate = false, className = "" }: StoneMarkProps) {
  const s = sizes[size];

  return (
    <div aria-hidden="true" className={`stone-mark relative isolate ${animate ? "stone-build" : ""} ${className}`}>
      <span className="stone-glow" />
      <span className="stone-ground" />
      <Image
        src="/brand/curated/logo/stone-mark.webp"
        alt=""
        width={s.width}
        height={s.height}
        sizes={s.sizes}
        priority={size === "hero"}
        className="stone-image relative h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
}

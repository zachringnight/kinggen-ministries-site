import Reveal from "./premium/Reveal";
import { stagger } from "./premium/stagger";

// ============================================
// ANIMATED COUNTER
// ============================================

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ value, suffix = "", prefix = "", className = "" }: AnimatedCounterProps) {
  return (
    <span className={className}>
      {prefix}
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

// ============================================
// IMPACT COUNTER SECTION
// ============================================

interface ImpactStat {
  value: number;
  suffix?: string;
  prefix?: string;
  staticValue?: string;
  animate?: boolean;
  label: string;
  description?: string;
}

interface ImpactCounterSectionProps {
  stats: ImpactStat[];
  className?: string;
  /** "gold": large gold numerals with thin gold rules between items (premium sanctuary band). */
  tone?: "white" | "gold";
}

// Static class names so Tailwind can see them: the desktop row has one column per stat.
const desktopColumns: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

export function ImpactCounterSection({ stats, className = "", tone = "white" }: ImpactCounterSectionProps) {
  const gold = tone === "gold";

  return (
    <div
      className={`grid grid-cols-2 ${desktopColumns[stats.length] ?? "md:grid-cols-4"} gap-6 md:gap-8 [&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1 ${className}`}
    >
      {stats.map((stat, index) => (
        // CSS reveal: fully visible in server HTML, without JavaScript and under reduced motion.
        <Reveal
          key={index}
          delay={stagger(index)}
          className={`text-center ${gold ? "md:border-l md:border-brand-gold-light/30 md:first:border-l-0 md:px-6" : ""}`}
        >
          <div
            className={
              gold
                ? "text-[clamp(2.25rem,5vw,4.25rem)] whitespace-nowrap font-semibold font-heading leading-none text-brand-gold-light mb-3"
                : "text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-white mb-2"
            }
          >
            {stat.animate === false ? (
              <span>{stat.staticValue ?? `${stat.prefix ?? ""}${stat.value}${stat.suffix ?? ""}`}</span>
            ) : (
              <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} duration={1.8} />
            )}
          </div>
          <div className="text-lg md:text-xl font-medium text-white mb-1">{stat.label}</div>
          {stat.description && <div className="text-sm text-white/95">{stat.description}</div>}
        </Reveal>
      ))}
    </div>
  );
}

interface GoldRuleProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export default function GoldRule({ orientation = "horizontal", className = "" }: GoldRuleProps) {
  const shape =
    orientation === "vertical"
      ? "w-px self-stretch bg-gradient-to-b from-transparent via-brand-gold-light/60 to-transparent"
      : "h-px w-full bg-gradient-to-r from-transparent via-brand-gold/70 to-transparent";

  return <span aria-hidden="true" className={`block ${shape} ${className}`} />;
}

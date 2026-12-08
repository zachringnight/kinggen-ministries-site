import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: "div" | "li" | "section";
  /** Delay in milliseconds. */
  delay?: number;
  className?: string;
}

// Existing page layouts keep their semantic wrapper; content is visible at first paint.
export default function Reveal({ children, as: Tag = "div", className }: RevealProps) {
  return <Tag className={className}>{children}</Tag>;
}

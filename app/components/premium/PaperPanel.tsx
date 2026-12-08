import type { ReactNode } from "react";

interface PaperPanelProps {
  children: ReactNode;
  as?: "div" | "article" | "section" | "li";
  accent?: "top" | "corner" | "none";
  interactive?: boolean;
  className?: string;
}

const accentClass = { top: "gold-hairline", corner: "gold-corner", none: "" } as const;

export default function PaperPanel({
  children,
  as: Tag = "div",
  accent = "top",
  interactive = false,
  className = "",
}: PaperPanelProps) {
  return (
    <Tag className={`paper-panel ${accentClass[accent]} ${interactive ? "panel-interactive" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

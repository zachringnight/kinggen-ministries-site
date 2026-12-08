import type { ReactNode } from "react";

interface GlassPanelProps {
  children: ReactNode;
  as?: "div" | "article" | "section";
  interactive?: boolean;
  className?: string;
}

export default function GlassPanel({
  children,
  as: Tag = "div",
  interactive = false,
  className = "",
}: GlassPanelProps) {
  return <Tag className={`glass-panel ${interactive ? "panel-interactive" : ""} ${className}`}>{children}</Tag>;
}

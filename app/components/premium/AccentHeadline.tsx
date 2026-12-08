import type { ReactNode } from "react";

interface AccentHeadlineProps {
  text: string;
  /** Words inside `text` set in gold italic. Ignored if not found. */
  accent: string;
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  /** Masked line-by-line rise (hero use). */
  lines?: boolean;
  className?: string;
}

export default function AccentHeadline({
  text,
  accent,
  as: Tag = "h1",
  tone = "dark",
  lines = false,
  className = "",
}: AccentHeadlineProps) {
  const index = accent ? text.indexOf(accent) : -1;
  const line = (content: ReactNode, i: number) =>
    lines ? (
      <span className="headline-line" style={{ animationDelay: `${i * 90}ms` }}>
        <span className="headline-line-inner">{content}</span>
      </span>
    ) : (
      content
    );

  if (index === -1) {
    return (
      <Tag data-tone={tone} className={className}>
        {line(text, 0)}
      </Tag>
    );
  }

  const before = text.slice(0, index);
  const after = text.slice(index + accent.length);

  return (
    <Tag data-tone={tone} className={className}>
      {before && line(before, 0)}
      {line(<em className="accent-italic">{accent}</em>, 1)}
      {after && line(after, 2)}
    </Tag>
  );
}

import { Fragment, type ReactNode } from "react";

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
  // Masked lines are inline-blocks, which swallow edge spaces, so lines are trimmed
  // and joined with a plain space text node between them.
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

  if (!lines) {
    return (
      <Tag data-tone={tone} className={className}>
        {before}
        <em className="accent-italic">{accent}</em>
        {after}
      </Tag>
    );
  }

  // Punctuation that hugs the accent (e.g. "for women.") stays on the accent line.
  const glued = after.match(/^[^\s]*/)?.[0] ?? "";
  const rest = after.slice(glued.length).trim();
  const parts: ReactNode[] = [];
  if (before.trim()) parts.push(line(before.trim(), 0));
  parts.push(
    line(
      <>
        <em className="accent-italic">{accent}</em>
        {glued}
      </>,
      1,
    ),
  );
  if (rest) parts.push(line(rest, 2));

  return (
    <Tag data-tone={tone} className={className}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {part}
        </Fragment>
      ))}
    </Tag>
  );
}

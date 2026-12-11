import type { CSSProperties } from "react";

interface SplitHeadingProps {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function SplitHeading({
  text,
  accent,
  className = "",
  as: Tag = "h2",
}: SplitHeadingProps) {
  const words = text.split(" ");
  const accentWords = accent ? accent.text.split(" ") : [];

  return (
    <Tag className={`split ${className}`}>
      {words.map((w, i) => (
        <span
          key={`w-${i}`}
          style={{ "--i": i } as CSSProperties}
          className="mr-[0.26em]"
        >
          {w}
        </span>
      ))}
      {accent &&
        accentWords.map((w, i) => (
          <span
            key={`a-${i}`}
            style={{ "--i": words.length + i } as CSSProperties}
            className={`mr-[0.26em] ${accent.className || ""}`}
          >
            {w}
          </span>
        ))}
    </Tag>
  );
}

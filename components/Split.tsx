import type { ElementType, ReactNode } from "react";

/**
 * A heading whose words rise into place one after another as it scrolls into view
 * (components/MotionRoot.tsx). The HTML is the plain heading text: each word is wrapped in a mask,
 * with the spaces between them kept, so it reads and copies normally and shows without script.
 */
export function Split({
  as: Tag = "h2",
  text,
  className = "",
  id,
  children,
}: {
  as?: ElementType;
  text: string;
  className?: string;
  id?: string;
  /** Rendered after the words (for example a screen-reader-only note). */
  children?: ReactNode;
}) {
  // A "\n" in the text is a line break where the design wants one.
  const lines = text.split("\n");
  return (
    <Tag id={id} data-split="" className={className}>
      {lines.map((line, lineIndex) => {
        const words = line.split(" ");
        return (
          <span key={`line-${lineIndex}`}>
            {lineIndex > 0 && <br />}
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className="split-mask">
                  <span className="split-word">{word}</span>
                </span>
                {index < words.length - 1 || lineIndex < lines.length - 1 ? " " : null}
              </span>
            ))}
          </span>
        );
      })}
      {children}
    </Tag>
  );
}

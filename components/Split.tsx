import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * A heading whose words rise into place one after another as it scrolls into view
 * (components/MotionRoot.tsx). The HTML is the plain heading text: each word is wrapped in a mask,
 * with the spaces between them kept, so it reads and copies normally and shows without script.
 * `onLoad` is for a heading at the top of the page: its words rise with CSS alone as the page
 * paints, without waiting for the motion script (so it is never the page's late largest paint).
 */
export function Split({
  as: Tag = "h2",
  text,
  className = "",
  id,
  onLoad = false,
  children,
}: {
  as?: ElementType;
  text: string;
  className?: string;
  id?: string;
  onLoad?: boolean;
  /** Rendered after the words (for example a screen-reader-only note). */
  children?: ReactNode;
}) {
  // A "\n" in the text is a line break where the design wants one.
  const lines = text.split("\n");
  let count = 0;
  return (
    <Tag id={id} data-split={onLoad ? undefined : ""} className={className}>
      {lines.map((line, lineIndex) => {
        const words = line.split(" ");
        return (
          <span key={`line-${lineIndex}`}>
            {lineIndex > 0 && <br />}
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className="split-mask">
                  {onLoad ? (
                    <span className="split-word word-in" style={{ "--i": count++ } as CSSProperties}>
                      {word}
                    </span>
                  ) : (
                    <span className="split-word">{word}</span>
                  )}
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

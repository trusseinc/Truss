import Link from "next/link";
import type { ReactNode } from "react";

// [label](href) and **bold**: the only marks content text may use (lib/content/types.ts).
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

const linkClass = "font-medium text-ink underline decoration-ink/30 underline-offset-[3px] hover:decoration-ink";

/** Draws a content string with its links and bold text. */
export function RichText({ text }: { text: string }): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    const [, label, href, bold] = match;
    if (bold) {
      out.push(<strong key={key++} className="font-semibold text-text-primary">{bold}</strong>);
    } else if (href.startsWith("/") || href.startsWith("#")) {
      out.push(<Link key={key++} href={href} className={linkClass}>{label}</Link>);
    } else {
      out.push(
        <a key={key++} href={href} className={linkClass} rel="noopener" target="_blank">
          {label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** The same text without marks: links become their label, bold becomes plain. For JSON-LD and llms.txt. */
export function plainText(text: string): string {
  return text.replace(TOKEN, (_m, label: string | undefined, _href: string | undefined, bold: string | undefined) => bold ?? label ?? "");
}

/** The same text as Markdown with absolute links, for llms-full.txt. */
export function markdownText(text: string, site: string): string {
  return text.replace(TOKEN, (_m, label: string | undefined, href: string | undefined, bold: string | undefined) =>
    bold ? `**${bold}**` : `[${label}](${href?.startsWith("/") ? site + href : href})`,
  );
}

/** Every link target in a string. */
export function linksIn(text: string): string[] {
  return Array.from(text.matchAll(TOKEN), (m) => m[2]).filter((href): href is string => Boolean(href));
}

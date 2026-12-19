import Link from "next/link";

const base = "pill inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium";
const sizes = { md: "h-11 px-6 text-[15px]", lg: "h-[52px] px-8 text-[16px]" } as const;
const kinds = {
  /** Navy with white text; darker on hover. */
  primary: "bg-ink text-on-ink hover:bg-ink-hover",
  /** White with a hairline border. */
  secondary: "border border-control-border bg-white text-text-primary hover:border-text-muted",
} as const;

type Props = {
  href: string;
  children: React.ReactNode;
  kind?: keyof typeof kinds;
  size?: keyof typeof sizes;
  className?: string;
};

/** A link drawn as a pill button. Grows to 102 % and darkens on hover, presses to 98 % (globals.css .pill). */
export function ButtonLink({ href, children, kind = "primary", size = "md", className = "" }: Props) {
  const classes = `${base} ${sizes[size]} ${kinds[kind]} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}

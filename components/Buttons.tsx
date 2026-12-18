import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-semibold " +
  "transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] motion-reduce:active:scale-100";
const sizes = { md: "h-10 px-4 text-[15px]", lg: "h-12 px-5 text-[16px]" } as const;
const kinds = {
  primary: "bg-ink text-on-ink hover:bg-[#2a2d35]",
  secondary: "border border-control-border bg-white text-text-primary hover:bg-sidebar",
  /** White with navy text, for the navy call-to-action band. */
  inverse: "bg-white text-brand hover:bg-brand-tint focus-visible:outline-white",
} as const;

type Props = {
  href: string;
  children: React.ReactNode;
  kind?: keyof typeof kinds;
  size?: keyof typeof sizes;
  className?: string;
};

/** A link drawn as a button: primary #111318 with white text, secondary white with a #E2E2E5 border, inverse white on navy. Presses down to 98 %. */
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

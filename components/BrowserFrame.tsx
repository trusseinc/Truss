import Image from "next/image";

/** A real screenshot of the web app, in a plain browser window. */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-border bg-white shadow-frame">
      <div className="flex h-10 items-center gap-3 border-b border-border bg-[#fbfaf8] px-4" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="size-3 rounded-full bg-control-border" />
          <span className="size-3 rounded-full bg-control-border" />
          <span className="size-3 rounded-full bg-control-border" />
        </span>
        <span className="mx-auto hidden h-6 w-[min(300px,50%)] items-center justify-center rounded-full bg-soft text-[12px] text-text-muted sm:flex">
          app.trusspayroll.com
        </span>
        <span className="hidden w-[54px] sm:block" />
      </div>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes} quality={90} className="block h-auto w-full" />
    </figure>
  );
}

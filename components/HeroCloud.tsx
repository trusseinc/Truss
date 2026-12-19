import Image from "next/image";

const LAYERS = [
  ["/hero/cloud-back.webp", "cloud-a"],
  ["/hero/cloud-middle.webp", "cloud-b"],
  ["/hero/cloud-front.webp", "cloud-c"],
] as const;

/**
 * The painted cloud behind the hero phones: Truss navy, orange and a little cream, heavily blurred
 * organic shapes with fine grain (scripts/prepare-images.mjs). Three layers drift slowly on their own
 * (about 40 s a loop, CSS only). The middle layer is the page's largest paint, so it is preloaded.
 */
export function HeroCloud({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <div className="relative h-full w-full">
        {LAYERS.map(([src, drift]) => (
          <div key={src} className={`cloud-layer ${drift}`}>
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1200px) 1400px, 140vw"
              className="object-contain"
              {...(drift === "cloud-b" ? { priority: true } : { loading: "eager" as const })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

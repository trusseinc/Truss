import Image from "next/image";

const LAYERS = [
  ["/hero/cloud-back.webp", "cloud-a"],
  ["/hero/cloud-middle.webp", "cloud-b"],
  ["/hero/cloud-front.webp", "cloud-c"],
] as const;

/**
 * The painted cloud behind the hero phones: Truss navy, orange and a little cream, heavily blurred
 * organic shapes with fine grain (scripts/prepare-images.mjs). Three layers drift slowly on their own
 * (about 40 s a loop); the script fades it in and grows it a little on scroll.
 */
export function HeroCloud({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" data-hero-cloud="" className={`pointer-events-none ${className}`}>
      <div data-hero-cloud-scale="" className="relative h-full w-full">
        {LAYERS.map(([src, drift]) => (
          <div key={src} className={`cloud-layer ${drift}`}>
            <Image src={src} alt="" fill sizes="(min-width: 1200px) 1400px, 140vw" className="object-contain" loading="eager" />
          </div>
        ))}
      </div>
    </div>
  );
}

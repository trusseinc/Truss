import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Split } from "@/components/Split";
import { TeamRing, type RingPhoto } from "./TeamRing";

const DESCRIPTION =
  "The Truss team: Devan Labbe, CEO, co-founder of TMD Remodeling in Salem, Massachusetts, and Shiwaum Khera, CTO, at Harvard University studying Statistics & Biology.";

export const metadata: Metadata = {
  title: "Team",
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: { title: "Team - Truss", description: DESCRIPTION, url: "/team" },
};

// Only these facts. Devan first, then Shiwaum.
const FOUNDERS = [
  {
    name: "Devan Labbe",
    title: "CEO",
    photo: "/team/devan.jpg",
    position: "50% 30%",
    points: [
      "Co-founder of TMD Remodeling in Salem, Massachusetts",
      "Runs construction jobs every day with the paperwork Truss replaces",
      "Leads Truss's sales and customer relationships",
    ],
  },
  {
    name: "Shiwaum Khera",
    title: "CTO",
    photo: "/team/shiwaum.jpg",
    position: "50% 52%",
    points: ["Harvard University, studying Statistics & Biology", "Builds the Truss iPhone app, web app and backend"],
  },
] as const;

const NAMES: Record<string, string> = { "devan.jpg": "Devan Labbe", "shiwaum.jpg": "Shiwaum Khera" };

/** The ring holds at least this many photos: with fewer files, they repeat. */
const RING_MIN = 12;
const RING_MAX = 16;

/** A fixed tilt between -8 and 8 degrees for each place in the ring (the same on every build). */
function tiltFor(index: number): number {
  const x = Math.sin(index * 12.9898 + 4.1414) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 160 - 80) / 10;
}

/**
 * Every photo in public/team (the founders and photo-01.jpg, photo-02.jpg… when they are added), read
 * when the site is built. Each photo's first place in the ring carries its description; repeats
 * are decorative.
 */
function ringPhotos(): RingPhoto[] {
  const files = readdirSync(join(process.cwd(), "public/team"))
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort((a, b) => {
      const extra = (file: string) => (NAMES[file] ? 1 : 0);
      return extra(a) - extra(b) || a.localeCompare(b, "en", { numeric: true });
    });
  const count = Math.min(RING_MAX, Math.max(RING_MIN, files.length));
  return Array.from({ length: count }, (_, index) => {
    const file = files[index % files.length];
    const first = index < files.length;
    const alt = !first ? "" : NAMES[file] ? `${NAMES[file]}, Truss` : "A photo of the Truss team";
    return { src: `/team/${file}`, alt, tilt: tiltFor(index) };
  });
}

export default function TeamPage() {
  return (
    <>
      <TeamRing photos={ringPhotos()} />

      <section aria-labelledby="founders-title" className="mx-auto max-w-page px-5 pb-28 pt-20 sm:px-8 md:pb-36 md:pt-28">
        <Split id="founders-title" text="The founders" className="display text-center text-[44px] sm:text-[60px] lg:text-[72px]" />
        <ul data-stagger="" className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2">
          {FOUNDERS.map((person) => (
            <li key={person.name} data-rise="" className="lift overflow-hidden rounded-card border border-border bg-white">
              <div className="relative aspect-[4/5] w-full bg-soft sm:aspect-[5/5]">
                <Image
                  src={person.photo}
                  alt={`${person.name}, ${person.title} of Truss`}
                  fill
                  sizes="(min-width: 1200px) 580px, (min-width: 768px) 48vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: person.position }}
                />
              </div>
              <div className="p-8 sm:p-10">
                <h3 className="display text-[40px] sm:text-[48px]">{person.name}</h3>
                <p className="mt-1 text-[15px] font-medium uppercase tracking-[0.08em] text-text-muted">{person.title}</p>
                <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
                  {person.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[16px] leading-relaxed text-text-primary">
                      <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

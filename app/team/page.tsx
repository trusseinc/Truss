import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/Buttons";
import { JsonLd } from "@/components/JsonLd";
import { APP_URL } from "@/lib/links";
import { SUMMARY, breadcrumbSchema, pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Meet the founders of Truss: Devan Labbe, CEO, co-founder of TMD Remodeling in Salem, MA, and Shiwaum Khera, CTO, at Harvard University.";

export const metadata: Metadata = pageMetadata({ title: "Truss Team: Founders Devan Labbe and Shiwaum Khera", description: DESCRIPTION, path: "/team" });

// Only these facts. Devan first, then Shiwaum.
const FOUNDERS = [
  {
    name: "Devan Labbe",
    title: "CEO",
    // A square photo: the 4:5 frame trims its sides.
    photo: "/team/devan.jpg",
    tilt: -2,
    tape: false,
    points: [
      "Co-founder of TMD Remodeling in Salem, Massachusetts",
      "Runs construction jobs every day with the paperwork Truss replaces",
      "Leads Truss's sales and customer relationships",
    ],
  },
  {
    name: "Shiwaum Khera",
    title: "CTO",
    // Cropped to 4:5 with the top of his hair 8% below the frame (scripts/prepare-images.mjs).
    photo: "/team/shiwaum-card.jpg",
    tilt: 2,
    tape: true,
    points: ["Harvard University, studying Statistics & Biology", "Builds the Truss iPhone app, web app and backend"],
  },
] as const;

/**
 * The founders as two instant photos under a big headline. All motion is CSS (globals.css, "Team
 * page"): the heading rises in, then the cards drop into their tilt one after the other; hover
 * straightens a card and lifts it. With reduce-motion everything is simply there, and without
 * script the page is the same.
 */
export default function TeamPage() {
  return (
    <>
    <JsonLd
      data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Team", path: "/team" },
      ])}
    />
    <section aria-labelledby="team-title" className="overflow-x-clip px-5 pb-28 pt-16 sm:px-8 sm:pt-24 md:pb-36">
      <div className="text-center">
        <h1
          id="team-title"
          className="rise-in font-sans text-[48px] font-bold leading-none tracking-[-0.04em] text-wordmark sm:text-[88px]"
        >
          Built by people <br className="hidden sm:inline" />
          you can trust.
        </h1>
        <p className="rise-in mt-6 text-[18px] text-text-muted sm:text-[20px]" style={{ "--delay": "80ms" } as CSSProperties}>
          The founders of Truss.
        </p>
        <p className="rise-in mx-auto mt-4 max-w-[600px] text-[15px] leading-relaxed text-text-muted" style={{ "--delay": "120ms" } as CSSProperties}>
          {SUMMARY}
        </p>
        <div className="rise-in mt-8" style={{ "--delay": "160ms" } as CSSProperties}>
          <ButtonLink href={APP_URL} size="lg">
            Get started
          </ButtonLink>
        </div>
      </div>

      <ul className="mx-auto mt-12 grid max-w-[760px] justify-items-center gap-16 sm:mt-14 sm:grid-cols-2 sm:gap-10">
        {FOUNDERS.map((person, index) => (
          <li key={person.name} className="w-full max-w-[290px] sm:max-w-[330px]">
            <div
              className="card-drop"
              style={{ "--delay": `${450 + index * 150}ms`, "--extra": `${person.tilt * 3}deg` } as CSSProperties}
            >
              <figure className="snapshot" style={{ "--tilt": `${person.tilt}deg` } as CSSProperties}>
                {person.tape && <span aria-hidden="true" className="tape" />}
                <div className="relative aspect-[4/5] overflow-hidden bg-soft">
                  <Image
                    src={person.photo}
                    alt={`${person.name}, ${person.title} of Truss`}
                    fill
                    priority
                    sizes="(min-width: 640px) 302px, 262px"
                    className="object-cover"
                  />
                </div>
              </figure>
            </div>

            <div className="mt-8 px-1 text-left">
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-wordmark">{person.name}</h2>
              <p className="mt-0.5 text-[15px] text-text-muted">{person.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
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

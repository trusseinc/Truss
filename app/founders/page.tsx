import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction } from "@/components/CallToAction";
import { PersonIcon } from "@/components/Icons";

const DESCRIPTION =
  "Truss is built by Shiv Khera, a Harvard student who builds the product, and Devan Labbe, co-founder of TMD Remodeling in Revere, Massachusetts.";

export const metadata: Metadata = {
  title: "Founders",
  description: DESCRIPTION,
  alternates: { canonical: "/founders" },
  openGraph: { title: "Founders - Truss", description: DESCRIPTION, url: "/founders" },
};

type Founder = {
  name: string;
  /** PLACEHOLDER until the founders' titles are decided: it stays visible on the page on purpose. */
  title: string;
  bio: string[];
  /** A square photo under /public, or null for an empty, marked picture slot. */
  photo: string | null;
};

const FOUNDERS: Founder[] = [
  {
    name: "Shiv Khera",
    title: "[SHIV'S TITLE]",
    bio: [
      "Shiv Khera is a student at Harvard, studying computer science and entrepreneurship.",
      "Shiv builds the Truss product: the iPhone app and the web app.",
      "That work turns the paperwork of a construction job, from the estimate to the last invoice, into one place to run it.",
    ],
    photo: "/founders/shiwaum.jpg",
  },
  {
    name: "Devan Labbe",
    title: "[DEVAN'S TITLE]",
    bio: [
      "Devan Labbe is a co-founder of TMD Remodeling in Revere, Massachusetts.",
      "Devan runs jobs every day, with the same estimates, contracts, change orders and invoices that Truss replaces.",
      "Devan brings that experience of running jobs to Truss.",
    ],
    photo: "/founders/devan.jpg",
  },
];

export default function FoundersPage() {
  return (
    <>
      <section className="mx-auto max-w-page px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <h1 className="mx-auto max-w-[760px] text-center text-[38px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[52px]">
          Built by people who run construction jobs
        </h1>

        <ul className="mx-auto mt-14 grid max-w-[920px] gap-5 md:grid-cols-2">
          {FOUNDERS.map((founder) => (
            <li key={founder.name} className="rounded-card border border-border bg-white p-6 sm:p-7">
              <PhotoSlot founder={founder} />
              <h2 className="mt-6 text-[22px] font-semibold tracking-[-0.01em]">{founder.name}</h2>
              <p className="mt-1 text-[15px] font-medium text-text-muted">{founder.title}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-text-muted">{founder.bio.join(" ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-title" className="border-t border-border bg-sidebar">
        <div className="mx-auto max-w-[760px] px-5 py-20 sm:px-8">
          <h2 id="why-title" className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">
            Why we built Truss
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-text-muted sm:text-[18px]">
            Contractors juggle separate tools for signatures, change orders and invoices, and the job gets split across all
            of them. Truss puts them in one place, built for how jobs actually run: the estimate and the contract are signed
            from a link, signed change orders move the job total, and invoices are paid by card or bank.
          </p>
        </div>
      </section>

      <CallToAction />
    </>
  );
}

function PhotoSlot({ founder }: { founder: Founder }) {
  if (founder.photo) {
    return (
      <Image
        src={founder.photo}
        alt={`${founder.name}`}
        width={512}
        height={512}
        sizes="96px"
        className="size-24 rounded-card border border-border object-cover"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Photo of ${founder.name} to come`}
      className="flex size-24 items-center justify-center rounded-card border border-dashed border-control-border bg-sidebar text-text-muted"
    >
      <PersonIcon className="size-8" />
    </div>
  );
}

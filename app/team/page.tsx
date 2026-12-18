import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { Reveal } from "@/components/Reveal";
import { CameraHeading, type Member } from "./CameraHeading";

const DESCRIPTION =
  "The Truss team: Devan Labbe, CEO, co-founder of TMD Remodeling in Salem, Massachusetts, and Shiwaum Khera, CTO, at Harvard University studying Statistics & Biology.";

export const metadata: Metadata = {
  title: "Team",
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: { title: "Team - Truss", description: DESCRIPTION, url: "/team" },
};

// Only these facts. Devan first, then Shiwaum.
const TEAM: Member[] = [
  {
    name: "Devan Labbe",
    title: "CEO",
    photo: "/founders/devan.jpg",
    tilt: -2.5,
    points: [
      "Co-founder of TMD Remodeling in Salem, Massachusetts",
      "Runs construction jobs every day with the paperwork Truss replaces",
      "Leads Truss's sales and customer relationships",
    ],
  },
  {
    name: "Shiwaum Khera",
    title: "CTO",
    photo: "/founders/shiwaum.jpg",
    tilt: 3,
    points: ["Harvard University, studying Statistics & Biology", "Builds the Truss iPhone app, web app and backend"],
  },
];

export default function TeamPage() {
  return (
    <>
      <section className="mx-auto max-w-page px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <CameraHeading members={TEAM} />
      </section>

      <section aria-labelledby="why-title" className="bg-sidebar">
        <Reveal className="mx-auto max-w-[760px] px-5 py-20 sm:px-8">
          <h2 id="why-title" className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[32px]">
            Why we built Truss
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-text-muted sm:text-[18px]">
            Contractors juggle separate tools for signatures, change orders and invoices, and the job gets split across all
            of them. Truss puts them in one place, built for how jobs actually run: the estimate and the contract are signed
            from a link, signed change orders move the job total, and invoices are paid by card or bank.
          </p>
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}

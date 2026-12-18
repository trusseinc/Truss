import { ButtonLink } from "@/components/Buttons";
import { Reveal } from "@/components/Reveal";
import { APP_URL } from "@/lib/links";

/** The closing band on Home and Team: Truss navy, white text and button, a faint orange glow at one corner. */
export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-brand text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgb(232_102_42/0.26),transparent_42%)]"
      />
      <Reveal className="relative mx-auto max-w-page px-5 py-20 text-center sm:px-8 md:py-24">
        <h2 id="cta-title" className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[36px]">
          Start free. Upgrade when your team grows.
        </h2>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={APP_URL} size="lg" kind="inverse">
            Get started
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

import { ButtonLink } from "@/components/Buttons";
import { APP_URL } from "@/lib/links";

/** The closing band on Home and Founders. */
export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-border">
      <div className="mx-auto max-w-page px-5 py-20 text-center sm:px-8 md:py-24">
        <h2 id="cta-title" className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[36px]">
          Start free. Upgrade when your team grows.
        </h2>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={APP_URL} size="lg">
            Get started
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

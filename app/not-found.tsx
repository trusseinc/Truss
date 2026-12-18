import { ButtonLink } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-page px-5 py-28 text-center sm:px-8">
      <h1 className="text-[32px] font-semibold tracking-[-0.02em]">This page doesn&rsquo;t exist</h1>
      <p className="mt-3 text-[17px] text-text-muted">The address may be wrong, or the page has moved.</p>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/" kind="secondary">
          Go to Home
        </ButtonLink>
      </div>
    </section>
  );
}

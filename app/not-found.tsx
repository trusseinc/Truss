import { ButtonLink } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-page px-5 py-32 text-center sm:px-8">
      <h1 className="display text-[56px] sm:text-[72px]">This page doesn&rsquo;t exist</h1>
      <p className="mt-4 text-[18px] text-text-muted">The address may be wrong, or the page has moved.</p>
      <div className="mt-10 flex justify-center">
        <ButtonLink href="/" kind="secondary">
          Go to Home
        </ButtonLink>
      </div>
    </section>
  );
}

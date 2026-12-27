import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="display text-2xl sm:text-4xl">This page is not here</h1>
      <p className="mb-6 mt-4 max-w-xl leading-relaxed text-muted">
        The skill may not be finished yet, or the address may be wrong.
      </p>
      <Link href="/" className="font-medium text-accent underline underline-offset-4">
        Back to home
      </Link>
    </>
  );
}

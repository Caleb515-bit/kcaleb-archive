import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
        Record Not Found
      </span>
      <h1 className="mt-4 font-display text-6xl text-bone glow-text-gold sm:text-8xl">
        404
      </h1>
      <p className="mt-5 max-w-md font-body text-bone/60">
        This page was never written into the Archive, or something has
        already erased it. Either way, it isn&rsquo;t here.
      </p>
      <Link
        href="/"
        className="mt-10 border border-gold/60 px-8 py-3 font-mono text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-void"
      >
        Return to the Record
      </Link>
    </section>
  );
}

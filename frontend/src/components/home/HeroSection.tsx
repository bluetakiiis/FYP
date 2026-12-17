import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative isolate py-8 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-screen -translate-x-1/2 bg-center bg-no-repeat md:block"
        style={{
          backgroundImage: "url('/leaf.svg')",
          backgroundSize: "100% 100%",
        }}
      />

      <div className="relative z-10 mx-auto max-w-162.5 text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-primary-light/70 px-3.5 py-2 text-xs font-semibold text-muted">
          <span className="size-2 rounded-full bg-primary" />
          Local image detection
        </div>

        <h1 className="text-[clamp(3.5rem,7vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-primary-dark">
          Read what
          <br />
          your <span className="font-serif italic text-primary">leaves</span> say.
        </h1>

        <p className="mx-auto mt-7 max-w-lg text-lg leading-relaxed text-text-soft">
          LeafLine gives small growers and home gardeners an initial,
          privacy-conscious indication of possible plant disease from a single
          leaf image.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-dark shadow-primary-button transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Diagnose a leaf
            <svg
              aria-hidden="true"
              className="size-3.5 shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 11 11 5M6 5h5v5" />
            </svg>
          </Link>
          <Link
            href="/tutorial"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-6 py-3.5 text-sm font-bold text-primary-dark transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="flex size-5 items-center justify-center rounded-full bg-primary-light text-[9px]">
              <span aria-hidden="true">▶</span>
            </span>
            Watch tutorial
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-muted sm:gap-5">
          <span>Local processing</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-primary" />
          <span>Optional second opinion</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-primary" />
          <span>Personal history</span>
        </div>

        <div className="mx-auto mt-7 flex max-w-md items-center justify-center gap-2.5 text-left text-xs leading-relaxed text-muted">
          <svg
            aria-hidden="true"
            className="size-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <p>
            <span className="font-semibold text-primary-dark">
              Your photo stays yours.
            </span>{" "}
            Images aren&apos;t saved to your history.
          </p>
        </div>
      </div>
    </section>
  );
}

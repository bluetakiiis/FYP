import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Leaf disease detection",
    description:
      "Upload a leaf photo to identify potential plant diseases using machine learning.",
  },
  {
    number: "02",
    title: "Confidence & verification",
    description:
      "View prediction confidence and request an optional AI second opinion.",
  },
  {
    number: "03",
    title: "Weather & history",
    description:
      "Explore local weather context and revisit your previous diagnoses.",
  },
];

export function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
      <div className="mx-auto w-full max-w-5xl">
        {/* Page heading */}
        <header>
          <p className="text-[11px] font-bold tracking-[1.6px] text-primary-mid">
            LEAFLINE / ABOUT
          </p>

          <h1 className="mt-3 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-[-0.055em] text-text">
            About{" "}
            <span className="font-serif italic font-medium text-primary-mid">
              LeafLine.
            </span>
          </h1>

          <p className="mt-4 text-sm leading-6 text-muted">
            A plant health companion for home gardeners and small-scale growers.
          </p>
        </header>

        {/* Features */}
        <section className="mt-9">
          <div className="mb-4 border-b border-border pb-3">
            <h2 className="text-[11px] font-bold tracking-[1.4px] text-primary-mid">
              WHAT LEAFLINE DOES
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <span className="font-serif text-3xl text-primary-mid">
                  {feature.number}
                </span>

                <h3 className="mt-4 text-base font-semibold text-text">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mt-9 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-base font-semibold text-text">How it works</h2>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
            LeafLine analyses leaf images directly in your browser and provides
            a disease prediction with a confidence score. You can request a
            second opinion, check weather context and save your results for
            future reference.
          </p>
        </section>

        {/* Privacy and limitations */}
        <section className="mt-9 grid gap-6 border-t border-border pt-6 sm:grid-cols-2 sm:gap-10">
          <div>
            <h2 className="text-base font-semibold text-text">Privacy</h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Images are processed locally for the primary prediction and are
              not stored in your history by default. An optional AI second
              opinion requires sending the image to an external service.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-text">Limitations</h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              LeafLine supports selected plant diseases. Predictions are not
              guaranteed diagnoses and should not replace professional
              agricultural advice.
            </p>
          </div>
        </section>

        {/* Actions */}
        <section className="mt-9 flex flex-wrap gap-3 border-t border-border pt-6">
          <Link
            href="/upload"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-dark transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            New diagnosis
          </Link>

          <Link
            href="/tutorial"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-text transition hover:bg-primary-light"
          >
            View tutorial
          </Link>
        </section>
      </div>
    </main>
  );
}

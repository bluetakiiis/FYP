const features = [
  {
    number: "01",
    title: "Capture",
    description: "Upload or photograph a clear close-up of the affected leaf.",
  },
  {
    number: "02",
    title: "Detect",
    description: "The local TensorFlow.js model identifies the likely disease.",
  },
  {
    number: "03",
    title: "Understand",
    description:
      "Review confidence, context and an optional Gemini second opinion.",
  },
];

export function FeatureSection() {
  return (
    <section
      aria-label="How LeafLine works"
      className="mt-6 grid gap-4 md:grid-cols-3"
    >
      {features.map((feature) => (
        <article
          key={feature.number}
          className="group rounded-24 bg-linear-to-b from-surface/90 to-primary-light/80 p-7 text-center shadow-result backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-primary-button md:p-8"
        >
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-feature-number text-sm font-bold text-feature-number-text transition group-hover:bg-feature-number-hover">
            {feature.number}
          </span>
          <h2 className="mt-5 text-xl font-bold text-primary-dark">
            {feature.title}
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
            {feature.description}
          </p>
        </article>
      ))}
    </section>
  );
}

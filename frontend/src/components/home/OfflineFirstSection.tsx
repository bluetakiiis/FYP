export function OfflineFirstSection() {
  return (
    <section
      aria-label="Offline-first design"
      className="mt-8 flex flex-col gap-5 rounded-28 bg-primary-light/80 p-6 shadow-result backdrop-blur-2xl sm:flex-row sm:items-center sm:p-8"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-surface/75 text-primary-mid">
        <svg
          aria-hidden="true"
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8.2 17H6a4 4 0 0 1-.7-7.94" />
          <path d="M9.5 5.2A6 6 0 0 1 19 9a4 4 0 0 1-.3 8h-5.2" />
          <path d="m3 3 18 18" />
        </svg>
      </span>

      <div className="min-w-0 flex-1">
        <h2 className="text-base font-bold text-primary-dark">
          Works in the garden, even out of range.
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-text-soft">
          LeafLine is designed for on-device checks: once the local model is
          downloaded, leaf checks can work offline. Weather context and a
          Gemini second opinion need an internet connection.
        </p>
      </div>

      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-surface/70 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-primary-mid sm:self-center">
        <span className="size-2 rounded-full bg-primary" />
        ON-DEVICE FIRST
      </span>
    </section>
  );
}

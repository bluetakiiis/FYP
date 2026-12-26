import type { DiagnosisStage } from "./diagnosisService";

interface DiagnosisProcessingProps {
  stage: DiagnosisStage;
  fileName: string;
}

const steps: { id: DiagnosisStage; title: string; description: string }[] = [
  {
    id: "uploading",
    title: "Uploading photo",
    description: "Preparing your selected leaf image.",
  },
  {
    id: "analysing",
    title: "Analysing leaf image",
    description: "The local plant-disease model is examining the image.",
  },
  {
    id: "preparing",
    title: "Preparing diagnosis",
    description: "Organising the model response for your results.",
  },
];

export function DiagnosisProcessing({
  stage,
  fileName,
}: DiagnosisProcessingProps) {
  const activeIndex = steps.findIndex((step) => step.id === stage);

  return (
    <section
      aria-live="polite"
      aria-busy="true"
      className="mx-auto flex w-full max-w-xl flex-col items-center py-12 sm:py-16"
    >
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary-light text-primary-dark">
        <svg
          aria-hidden="true"
          className="size-8 animate-pulse"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.5 3.5C12 3.5 5 6.5 5 13a5.5 5.5 0 0 0 5.5 5.5c6.5 0 9.5-7 10-15Z" />
          <path d="M3.5 21c2.5-5 6.5-8.5 12-11" />
        </svg>
      </div>

      <p className="text-[11px] font-bold tracking-[1.6px] text-muted">
        LEAFLINE ANALYSIS
      </p>
      <h1 className="mt-2 text-center text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        Taking a closer look.
      </h1>
      <p className="mt-3 max-w-md text-center text-sm leading-6 text-muted">
        Keep this page open while LeafLine processes your leaf photo.
      </p>

      <div className="mt-8 w-full rounded-26 border border-border bg-surface/90 p-5 shadow-result sm:p-6">
        <p className="mb-5 truncate text-xs font-medium text-muted" title={fileName}>
          {fileName}
        </p>
        <ol className="space-y-5">
          {steps.map((step, index) => {
            const complete = index < activeIndex;
            const active = index === activeIndex;

            return (
              <li key={step.id} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    complete
                      ? "bg-success-subtle text-success"
                      : active
                        ? "bg-primary-dark text-background"
                        : "bg-neutral-soft text-muted"
                  }`}
                >
                  {complete ? (
                    <svg
                      className="size-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  ) : active ? (
                    <svg
                      className="size-5 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    >
                      <path d="M20 12a8 8 0 1 1-8-8" />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-sm font-semibold ${
                      complete || active ? "text-text" : "text-muted"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    {step.description}
                  </span>
                </span>
                <span className="text-[11px] font-bold tabular-nums text-muted">
                  {complete ? "DONE" : active ? "ACTIVE" : "WAITING"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        LeafLine provides an initial indication, not a confirmed plant diagnosis.
      </p>
    </section>
  );
}

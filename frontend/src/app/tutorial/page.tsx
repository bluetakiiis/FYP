import { Fragment } from "react";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { TutorialTip } from "@/components/tutorial/TutorialTip";

const tutorialTips = [
  {
    step: "01",
    title: "Capture in natural light",
    description:
      "Photograph a single leaf in daylight, avoiding harsh shadows and reflections.",
  },
  {
    step: "02",
    title: "Include healthy tissue",
    description:
      "A close-up that shows both affected and healthy areas gives the model useful context.",
  },
  {
    step: "03",
    title: "Review the result carefully",
    description:
      "Confidence is an indication, not a guarantee. LeafLine cannot replace a plant professional.",
  },
];

export default function TutorialPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-272 flex-col items-center gap-6 pt-3 pb-2">
          <header className="flex w-full flex-col items-center gap-4 text-center">
            <p className="text-[13px] font-bold leading-5 tracking-[1.7px] text-muted">
              QUICK GUIDE
            </p>

            <h1 className="text-[clamp(1.75rem,4.72vw,4.25rem)] font-semibold leading-none tracking-tighter text-text">
              One good photo
              <br />
              makes the difference.
            </h1>

            <p className="max-w-175 text-[13px] leading-5 text-muted">
              A short guide to uploading or capturing a useful leaf image and
              understanding the result.
            </p>
          </header>

          <section
            aria-label="Tutorial video"
            className="flex aspect-video w-full items-center justify-center rounded-32 bg-text p-4 sm:p-6"
          >
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-24 bg-black/80">
              <video
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              >
                <source src="/videos/tutorial.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
          </section>

          <section
            aria-label="Photo tips"
            className="flex w-full flex-col overflow-hidden rounded-28 border border-border bg-surface sm:h-37.5 sm:flex-row"
          >
            {tutorialTips.map((tip, index) => (
              <Fragment key={tip.step}>
                <TutorialTip
                  step={tip.step}
                  title={tip.title}
                  description={tip.description}
                  variant="plain"
                  className="h-full flex-1 sm:min-w-0"
                />

                {index < tutorialTips.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="h-px w-full shrink-0 bg-border sm:h-auto sm:w-px sm:self-stretch"
                  />
                )}
              </Fragment>
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

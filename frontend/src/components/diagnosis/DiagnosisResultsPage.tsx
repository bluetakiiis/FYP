"use client";

import Link from "next/link";
import { useState } from "react";
import { useDiagnosisFlow } from "@/context/DiagnosisFlowContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ResultPagination } from "./ResultPagination";

type ResultPanel = "local" | "gemini" | "weather";

const weatherBadgeVariants = {
  neutral: "weather-neutral",
  supporting: "weather-supporting",
  insufficient: "weather-insufficient",
} as const;

function formatInferenceTime(milliseconds: number) {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) return null;

  return `${(milliseconds / 1000).toFixed(2)} s`;
}

export function DiagnosisResultsPage() {
  const { selectedFile, previewUrl, diagnosisResult } = useDiagnosisFlow();

  const [activePanelIndex, setActivePanelIndex] = useState(0);

  const availablePanels: ResultPanel[] = [];

  if (diagnosisResult) {
    availablePanels.push("local");

    if (diagnosisResult.secondOpinion) {
      availablePanels.push("gemini");
    }

    if (diagnosisResult.weather) {
      availablePanels.push("weather");
    }
  }

  const safePanelIndex = Math.min(
    activePanelIndex,
    Math.max(availablePanels.length - 1, 0),
  );

  const activePanel = availablePanels[safePanelIndex] ?? "local";

  const confidence =
    diagnosisResult && Number.isFinite(diagnosisResult.confidence)
      ? Math.min(100, Math.max(0, diagnosisResult.confidence))
      : 0;

  const inferenceTime =
    diagnosisResult?.inferenceTimeMs === undefined
      ? null
      : formatInferenceTime(diagnosisResult.inferenceTimeMs);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-12 sm:px-8">
        <div className="mx-auto w-full max-w-5xl pt-4 sm:pt-6">
          <Link
            href="/upload"
            className="inline-flex min-h-8 items-center gap-2 rounded-full px-3 text-xs font-semibold text-text transition hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg
              aria-hidden="true"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to photo
          </Link>

          {!diagnosisResult || !selectedFile ? (
            <section
              className="mx-auto flex max-w-lg flex-col items-center py-16 text-center sm:py-20"
              aria-labelledby="result-unavailable-title"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-warning-subtle text-warning">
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
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5m0 3h.01" />
                </svg>
              </span>

              <p className="mt-5 text-[11px] font-bold tracking-[1.5px] text-muted">
                LEAF DIAGNOSIS
              </p>

              <h1
                id="result-unavailable-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl"
              >
                No diagnosis to display yet.
              </h1>

              <p className="mt-3 text-sm leading-6 text-muted">
                The results page is available once LeafLine receives a real
                response from the local diagnosis service.
              </p>

              <Link
                href="/upload"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-dark shadow-primary-button transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Choose a photo
              </Link>
            </section>
          ) : (
            <>
              <header className="mt-5 flex flex-col items-center gap-3 text-center">
                <p className="text-[11px] font-bold tracking-[1.6px] text-muted">
                  LEAF DIAGNOSIS
                </p>

                <h1 className="text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-tight tracking-[-0.04em] text-text">
                  Your leaf&apos;s first look
                </h1>

                <p className="max-w-xl text-sm leading-6 text-muted">
                  Review the visible symptoms, likely cause, and recommended
                  next steps for your leaf.
                </p>
              </header>

              <section
                className="mt-7 grid items-stretch gap-5 md:grid-cols-[minmax(0,350px)_minmax(0,1fr)]"
                aria-label="Image and result"
              >
                <figure className="relative flex min-h-70 min-w-0 flex-col justify-end overflow-hidden rounded-26 border border-border bg-neutral-soft shadow-result md:min-h-85">
                  {previewUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={previewUrl}
                      alt={`Leaf photo submitted for diagnosis: ${selectedFile.name}`}
                      className="absolute inset-0 size-full object-cover"
                    />
                  )}

                  <figcaption className="relative z-10 flex min-h-11.5 items-center bg-text/65 px-4 py-3 text-xs font-semibold text-white backdrop-blur-sm sm:px-4.5">
                    <span className="min-w-0 truncate">
                      {selectedFile.name}
                    </span>
                  </figcaption>
                </figure>

                <div className="min-w-0">
                  <div aria-live="polite" className="min-w-0">
                    {activePanel === "local" && (
                      <Card variant="local" className="min-h-85 p-5 sm:p-8">
                        <p className="text-[11px] font-bold tracking-[1.4px] text-primary-mid">
                          LOCAL DIAGNOSIS
                        </p>

                        {inferenceTime && (
                          <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-muted">
                            INFERENCE TIME · {inferenceTime}
                          </p>
                        )}

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                          <h2 className="min-w-0 wrap-break-word text-2xl font-bold leading-tight text-primary-mid sm:text-[31px]">
                            {diagnosisResult.finding}
                          </h2>

                          <Badge variant="confidence" size="md">
                            {confidence.toFixed(0)}% confidence
                          </Badge>
                        </div>

                        <div className="mt-5">
                          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold text-muted">
                            <span>Confidence estimate</span>
                            <span className="tabular-nums">
                              {confidence.toFixed(0)}%
                            </span>
                          </div>

                          <div
                            role="meter"
                            aria-label="Diagnosis confidence estimate"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={confidence}
                            className="h-2 overflow-hidden rounded-full bg-primary-dark/10"
                          >
                            <div
                              className="h-full rounded-full bg-primary transition-[width]"
                              style={{ width: `${confidence}%` }}
                            />
                          </div>
                        </div>

                        {diagnosisResult.summary && (
                          <p className="mt-5 text-sm leading-6 text-text-soft">
                            {diagnosisResult.summary}
                          </p>
                        )}

                        {diagnosisResult.visualSigns &&
                          diagnosisResult.visualSigns.length > 0 && (
                            <ul
                              aria-label="Visible symptoms"
                              className="mt-4 flex flex-wrap gap-2"
                            >
                              {diagnosisResult.visualSigns.map((sign) => (
                                <li
                                  key={sign}
                                  className="rounded-full bg-surface/55 px-3 py-1.5 text-xs text-text-soft"
                                >
                                  {sign}
                                </li>
                              ))}
                            </ul>
                          )}

                        {diagnosisResult.whyThisResult && (
                          <p className="mt-4 rounded-16 bg-surface/55 px-4 py-3 text-xs leading-5 text-text-soft">
                            <span className="font-semibold">
                              Why this result:{" "}
                            </span>
                            {diagnosisResult.whyThisResult}
                          </p>
                        )}
                      </Card>
                    )}

                    {activePanel === "gemini" &&
                      diagnosisResult.secondOpinion && (
                        <Card
                          variant="gemini"
                          className="min-h-85 p-5 sm:p-8"
                          title={diagnosisResult.secondOpinion.finding}
                          description={diagnosisResult.secondOpinion.summary}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-[11px] font-bold tracking-[1.4px] text-primary-mid">
                              GEMINI SECOND OPINION
                            </p>

                            <Badge variant="optional">OPTIONAL</Badge>
                          </div>

                          {diagnosisResult.secondOpinion.assessment && (
                            <p className="mt-5 text-sm leading-6 text-text-soft">
                              {diagnosisResult.secondOpinion.assessment}
                            </p>
                          )}
                        </Card>
                      )}

                    {activePanel === "weather" && diagnosisResult.weather && (
                      <Card
                        variant="weather"
                        className="min-h-85 p-5 sm:p-8"
                        title="Weather context"
                        description={diagnosisResult.weather.summary}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-[11px] font-bold tracking-[1.4px]">
                            WEATHER CONTEXT
                          </p>

                          <Badge
                            variant={
                              weatherBadgeVariants[
                                diagnosisResult.weather.status
                              ]
                            }
                          >
                            {diagnosisResult.weather.status}
                          </Badge>
                        </div>

                        <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {diagnosisResult.weather.temperature && (
                            <div className="rounded-16 bg-weather-tile p-3">
                              <dt className="text-[10px] font-bold text-weather-muted">
                                TEMPERATURE
                              </dt>
                              <dd className="mt-1 text-lg font-semibold text-weather">
                                {diagnosisResult.weather.temperature}
                              </dd>
                            </div>
                          )}

                          {diagnosisResult.weather.humidity && (
                            <div className="rounded-16 bg-weather-tile p-3">
                              <dt className="text-[10px] font-bold text-weather-muted">
                                HUMIDITY
                              </dt>
                              <dd className="mt-1 text-lg font-semibold text-weather">
                                {diagnosisResult.weather.humidity}
                              </dd>
                            </div>
                          )}

                          {diagnosisResult.weather.rainfall && (
                            <div className="rounded-16 bg-weather-tile p-3">
                              <dt className="text-[10px] font-bold text-weather-muted">
                                RAINFALL
                              </dt>
                              <dd className="mt-1 text-lg font-semibold text-weather">
                                {diagnosisResult.weather.rainfall}
                              </dd>
                            </div>
                          )}
                        </dl>
                      </Card>
                    )}
                  </div>

                  {availablePanels.length > 1 && (
                    <div className="mt-3 px-1">
                      <ResultPagination
                        currentIndex={safePanelIndex}
                        total={availablePanels.length}
                        label="Result"
                        onChange={setActivePanelIndex}
                      />
                    </div>
                  )}
                </div>
              </section>

              <section className="mt-7" aria-labelledby="context-heading">
                <header className="mb-4 text-center">
                  <h2
                    id="context-heading"
                    className="text-xl font-bold text-text"
                  >
                    Would you like more context?
                  </h2>

                  <p className="mt-1 text-sm text-muted">
                    Both options are optional and supplementary to the local
                    result.
                  </p>
                </header>

                <div className="grid gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={!diagnosisResult.secondOpinion}
                    onClick={() =>
                      setActivePanelIndex(
                        Math.max(availablePanels.indexOf("gemini"), 0),
                      )
                    }
                    aria-label={
                      diagnosisResult.secondOpinion
                        ? "View second opinion"
                        : "Second opinion is not connected yet"
                    }
                    className="rounded-22 border border-transparent bg-gemini-soft p-5 text-left transition hover:bg-gemini-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-mid text-background">
                          <svg
                            aria-hidden="true"
                            className="size-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" />
                            <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
                          </svg>
                        </span>

                        <span className="text-sm font-bold leading-5 text-text">
                          Second opinion with Gemini
                        </span>
                      </div>

                      <Badge variant="optional">OPTIONAL</Badge>
                    </div>

                    <p className="mt-3 text-sm leading-5 text-text-soft">
                      A supplementary review, kept separate from your local
                      result.
                    </p>

                    <span className="mt-4 inline-flex text-xs font-bold text-primary-mid">
                      {diagnosisResult.secondOpinion
                        ? "View second opinion →"
                        : "Not connected yet"}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={!diagnosisResult.weather}
                    onClick={() =>
                      setActivePanelIndex(
                        Math.max(availablePanels.indexOf("weather"), 0),
                      )
                    }
                    aria-label={
                      diagnosisResult.weather
                        ? "View weather context"
                        : "Weather context is not connected yet"
                    }
                    className="rounded-22 border border-transparent bg-weather-soft p-5 text-left transition hover:bg-weather-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-weather-tile text-weather">
                          <svg
                            aria-hidden="true"
                            className="size-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20 15.5A4.5 4.5 0 0 0 17 7h-1.1A6 6 0 1 0 5 15.5" />
                            <path d="M8 19v2m4-2v2m4-2v2" />
                          </svg>
                        </span>

                        <span className="text-sm font-bold leading-5 text-text">
                          Check weather context
                        </span>
                      </div>

                      <Badge variant="optional">OPTIONAL</Badge>
                    </div>

                    <p className="mt-3 text-sm leading-5 text-weather-copy">
                      Compare recent temperature, humidity and rainfall with the
                      diagnosis.
                    </p>

                    <span className="mt-4 inline-flex text-xs font-bold text-weather">
                      {diagnosisResult.weather
                        ? "View weather context →"
                        : "Not connected yet"}
                    </span>
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

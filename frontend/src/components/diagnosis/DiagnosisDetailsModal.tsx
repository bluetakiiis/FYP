"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import type { DiagnosisHistoryItem } from "@/components/history/historyStorage";
import { ResultPagination } from "./ResultPagination";

type ResultPanel = "local" | "gemini" | "weather";

const weatherVariants = {
  neutral: "weather-neutral",
  supporting: "weather-supporting",
  insufficient: "weather-insufficient",
} as const;

export interface DiagnosisDetailsModalProps {
  open: boolean;
  diagnosis: DiagnosisHistoryItem | null;
  onClose: () => void;
  onDelete: () => void;
}

export function DiagnosisDetailsModal({
  open,
  diagnosis,
  onClose,
  onDelete,
}: DiagnosisDetailsModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!diagnosis) return null;

  const panels: ResultPanel[] = ["local"];
  if (diagnosis.secondOpinion) panels.push("gemini");
  if (diagnosis.weather) panels.push("weather");

  const safeIndex = Math.min(activeIndex, panels.length - 1);
  const activePanel = panels[safeIndex];
  const confidence = Math.min(100, Math.max(0, diagnosis.confidence));
  const date = new Date(diagnosis.diagnosedAt).toLocaleString();

  return (
    <Modal
      open={open}
      title={`${diagnosis.plant} · ${diagnosis.leafPart}`}
      description={`LEAF CHECK · ${date}`}
      onClose={onClose}
      width="lg"
    >
      <div className="grid gap-5">
        {activePanel === "local" && (
          <Card variant="local" className="p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-[1.4px] text-primary-mid">LOCAL DIAGNOSIS</p>
                {diagnosis.inferenceTimeMs !== undefined && (
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-muted">
                    INFERENCE TIME · {(diagnosis.inferenceTimeMs / 1000).toFixed(1)} S
                  </p>
                )}
              </div>
              <Badge variant="confidence" size="md">{confidence}% confidence</Badge>
            </div>

            <h2 className="mt-5 text-2xl font-bold leading-tight text-primary-mid sm:text-3xl">
              {diagnosis.finding}
            </h2>

            <div className="mt-5">
              <div className="mb-2 flex justify-between gap-3 text-xs font-semibold text-muted">
                <span>Confidence estimate</span>
                <span>{confidence}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-primary-dark/10">
                <div className="h-full rounded-full bg-primary" style={{ width: `${confidence}%` }} />
              </div>
            </div>

            {diagnosis.summary && (
              <p className="mt-5 text-sm leading-6 text-text-soft">{diagnosis.summary}</p>
            )}

            {diagnosis.visualSigns && diagnosis.visualSigns.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {diagnosis.visualSigns.map((sign) => (
                  <Badge key={sign} variant="neutral">{sign}</Badge>
                ))}
              </div>
            )}

            {diagnosis.whyThisResult && (
              <p className="mt-4 rounded-16 bg-surface/55 px-4 py-3 text-xs leading-5 text-text-soft">
                <span className="font-semibold">Why this result: </span>
                {diagnosis.whyThisResult}
              </p>
            )}
          </Card>
        )}

        {activePanel === "gemini" && diagnosis.secondOpinion && (
          <Card variant="gemini" className="min-h-64 p-5 sm:p-7">
            <p className="text-[11px] font-bold tracking-[1.4px] text-primary-mid">GEMINI SECOND OPINION</p>
            <Badge variant="optional" className="mt-4">IMAGE REVIEW</Badge>
            <h2 className="mt-4 text-2xl font-bold leading-tight text-text">
              {diagnosis.secondOpinion.finding}
            </h2>
            <p className="mt-3 text-sm leading-6 text-text-soft">{diagnosis.secondOpinion.summary}</p>
            {diagnosis.secondOpinion.assessment && (
              <p className="mt-4 text-xs leading-5 text-muted">
                <span className="font-semibold">Assessment: </span>
                {diagnosis.secondOpinion.assessment}
              </p>
            )}
          </Card>
        )}

        {activePanel === "weather" && diagnosis.weather && (
          <Card variant="weather" className="min-h-64 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-bold tracking-[1.4px]">WEATHER CONTEXT</p>
              <Badge variant={weatherVariants[diagnosis.weather.status]}>
                {diagnosis.weather.status}
              </Badge>
            </div>
            <h2 className="mt-2 text-lg font-semibold text-weather">Weather context</h2>
            <p className="mt-1 text-sm leading-5 text-weather-copy">{diagnosis.weather.summary}</p>
            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["TEMPERATURE", diagnosis.weather.temperature],
                ["RELATIVE HUMIDITY", diagnosis.weather.humidity],
                ["RAINFALL · 7 DAYS", diagnosis.weather.rainfall],
              ].map(([label, value]) => (
                <div key={label} className="rounded-16 bg-weather-tile p-3">
                  <dt className="text-[10px] font-bold text-weather-muted">{label}</dt>
                  <dd className="mt-2 text-lg font-semibold text-weather">{value || "—"}</dd>
                </div>
              ))}
            </dl>
          </Card>
        )}

        {panels.length > 1 && (
          <ResultPagination
            currentIndex={safeIndex}
            total={panels.length}
            label="Result"
            onChange={setActiveIndex}
          />
        )}

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold text-error shadow-sm transition hover:bg-error-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
          >
            <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
            </svg>
            Delete check
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-primary-mid px-5 text-sm font-semibold text-surface transition hover:bg-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}

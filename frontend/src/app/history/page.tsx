"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { Badge } from "@/components/ui/Badge";
import { ConfirmationModal } from "@/components/ui/ConfirmationModal";
import { DiagnosisDetailsModal } from "@/components/diagnosis/DiagnosisDetailsModal";
import { HistoryTableRow } from "@/components/history/HistoryTableRow";
import { useUserProfile } from "@/context/UserProfileContext";
import {
  getDiagnosisHistory,
  deleteDiagnosisHistory,
  type DiagnosisHistoryItem,
} from "@/components/history/historyStorage";

function formatWhen(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  const time = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  const today = new Date();
  const yesterday = new Date();

  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return `Today, ${time}`;
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${time}`;
  }

  return (
    date.toLocaleDateString([], {
      month: "short",
      day: "numeric",
    }) + `, ${time}`
  );
}

export default function HistoryPage() {
  const { profile } = useUserProfile();

  const [history, setHistory] = useState<DiagnosisHistoryItem[]>([]);
  const [selectedRecord, setSelectedRecord] =
    useState<DiagnosisHistoryItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const email = profile?.email;

    const timeoutId = window.setTimeout(() => {
      if (!email) {
        setHistory([]);
        setSelectedRecord(null);
        setDeleteId(null);
        return;
      }

      setHistory(getDiagnosisHistory(email));
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [profile?.email]);

  function deleteSelectedRecord() {
    if (!deleteId || !profile?.email) return;

    deleteDiagnosisHistory(profile.email, deleteId);

    setHistory((currentHistory) =>
      currentHistory.filter((record) => record.id !== deleteId),
    );

    setDeleteId(null);
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <div className="mx-auto w-full max-w-5xl">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-[1.6px] text-primary-mid">
                LEAFLINE / HISTORY
              </p>

              <h1 className="mt-3 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-[-0.055em] text-text">
                A little{" "}
                <span className="font-serif italic font-medium text-primary-mid">
                  history.
                </span>
              </h1>

              <p className="mt-4 text-sm leading-6 text-muted">
                Review recent leaf diagnoses, confidence scores, and local
                weather context.
              </p>
            </div>

            {profile && (
              <div className="flex items-baseline gap-2 sm:pb-1">
                <span className="font-serif text-3xl text-text">
                  {String(history.length).padStart(2, "0")}
                </span>

                <span className="text-[11px] font-bold tracking-[1.4px] text-primary-mid">
                  LEAF CHECKS
                </span>
              </div>
            )}
          </header>

          {!profile ? (
            <section className="mt-8 flex min-h-52 flex-col items-center justify-center rounded-2xl bg-surface px-6 py-10 text-center sm:mt-9">
              <h2 className="text-base font-semibold text-text">
                Sign in to save your history
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                Create an account or sign in to save your leaf checks and
                revisit past diagnoses.
              </p>

              <Link
                href="/account/auth"
                className="mt-7 inline-flex min-h-11 min-w-40 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-dark transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Sign in
              </Link>
            </section>
          ) : history.length === 0 ? (
            <section className="mt-9 rounded-2xl border border-border bg-surface px-6 py-12 text-center">
              <h2 className="text-base font-semibold text-text">
                No saved checks yet
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted">
                Your saved diagnoses will appear here after you complete a check
                while signed in.
              </p>

              <Link
                href="/upload"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-dark transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Start a diagnosis
              </Link>
            </section>
          ) : (
            <section className="mt-9" aria-labelledby="recent-checks-title">
              <div className="mb-4 flex items-center gap-3 border-b border-border pb-3">
                <h2
                  id="recent-checks-title"
                  className="text-[11px] font-bold tracking-[1.4px] text-primary-mid"
                >
                  RECENT CHECKS
                </h2>

                <Badge variant="confidence">{history.length}</Badge>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <table className="block w-full md:table">
                  <thead className="sr-only md:not-sr-only">
                    <tr className="hidden text-left text-[9px] font-semibold tracking-[1.2px] text-muted md:table-row">
                      <th className="px-4 py-2 font-semibold">PLANT</th>
                      <th className="px-4 py-2 font-semibold">FIRST LOOK</th>
                      <th className="px-4 py-2 font-semibold">CONFIDENCE</th>
                      <th className="px-4 py-2 font-semibold">WHEN</th>
                      <th className="px-4 py-2 font-semibold">CONTEXT</th>
                    </tr>
                  </thead>

                  <tbody className="grid md:table-row-group">
                    {history.map((record) => (
                      <HistoryTableRow
                        key={record.id}
                        plant={record.plant}
                        leafPart={record.leafPart}
                        finding={record.finding}
                        confidence={record.confidence}
                        date={formatWhen(record.diagnosedAt)}
                        context={
                          record.weather ? (
                            <Badge
                              variant={
                                record.weather.status === "supporting"
                                  ? "weather-supporting"
                                  : record.weather.status === "insufficient"
                                    ? "weather-insufficient"
                                    : "weather-neutral"
                              }
                            >
                              {record.weather.status === "neutral"
                                ? "Neutral"
                                : record.weather.status}
                            </Badge>
                          ) : (
                            <span className="text-xs text-muted">
                              Not checked
                            </span>
                          )
                        }
                        onOpen={() => setSelectedRecord(record)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 text-xs leading-5 text-muted">
                <span aria-hidden="true">◇</span>

                <span className="ml-2">
                  Select a check to review its diagnosis, visible symptoms, and
                  weather context.
                </span>
              </p>
            </section>
          )}
        </div>
      </main>

      <Footer />

      <DiagnosisDetailsModal
        key={selectedRecord?.id ?? "closed"}
        open={Boolean(selectedRecord)}
        diagnosis={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onDelete={() => {
          setDeleteId(selectedRecord?.id ?? null);
          setSelectedRecord(null);
        }}
      />

      <ConfirmationModal
        open={Boolean(deleteId)}
        title="Delete this check?"
        description="This diagnosis will be removed from your history."
        cancelText="Keep check"
        confirmText="Delete check"
        destructive
        onClose={() => setDeleteId(null)}
        onConfirm={deleteSelectedRecord}
      />
    </div>
  );
}

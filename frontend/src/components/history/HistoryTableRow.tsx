import type { ReactNode } from "react";

export interface HistoryTableRowProps {
  plant: string;
  leafPart: string;
  finding: string;
  confidence: number;
  date: string;
  context: ReactNode;
  onOpen: () => void;
}

export function HistoryTableRow({
  plant,
  leafPart,
  finding,
  confidence,
  date,
  context,
  onOpen,
}: HistoryTableRowProps) {
  const safeConfidence = Math.min(100, Math.max(0, confidence));

  return (
    <tr className="grid grid-cols-2 gap-x-3 gap-y-3 border-t border-border bg-surface p-4 transition hover:bg-primary-light/35 sm:p-5 md:table-row md:bg-transparent md:p-0">
      <td className="col-span-2 min-w-0 md:px-4 md:py-4">
        <button
          type="button"
          onClick={onOpen}
          className="flex w-full items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary-mid">
            <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.5 3.5C12 3.5 5 6.5 5 13a5.5 5.5 0 0 0 5.5 5.5c6.5 0 9.5-7 10-15Z" />
              <path d="M3.5 21c2.5-5 6.5-8.5 12-11" />
            </svg>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-text">{plant}</span>
            <span className="mt-1 block truncate text-xs text-muted">{leafPart}</span>
          </span>
        </button>
      </td>

      <td className="min-w-0 md:px-4 md:py-4">
        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-muted md:hidden">First look</span>
        <button type="button" onClick={onOpen} className="block max-w-full truncate text-left text-sm font-semibold text-text hover:underline">
          {finding}
        </button>
        <span className="mt-1 flex items-center gap-1.5 text-xs text-muted">
          <span className="size-1.5 rounded-full bg-primary" />
          Local model
        </span>
      </td>

      <td className="md:px-4 md:py-4">
        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-muted md:hidden">Confidence</span>
        <button type="button" onClick={onOpen} className="flex items-center gap-2 text-left">
          <span className="h-1.5 w-10 overflow-hidden rounded-full bg-primary-light">
            <span className="block h-full rounded-full bg-primary" style={{ width: `${safeConfidence}%` }} />
          </span>
          <span className="text-sm font-semibold tabular-nums text-text">{safeConfidence}%</span>
        </button>
      </td>

      <td className="md:px-4 md:py-4">
        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-muted md:hidden">When</span>
        <button type="button" onClick={onOpen} className="text-left text-xs text-muted hover:text-text">
          {date}
        </button>
      </td>

      <td className="md:px-4 md:py-4">
        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-muted md:hidden">Context</span>
        {context}
      </td>
    </tr>
  );
}

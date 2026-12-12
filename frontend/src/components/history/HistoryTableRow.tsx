import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { IconButton } from "@/components/ui/IconButton";

export interface HistoryTableRowProps {
  plant: string;
  finding: string;
  confidence: number;
  date: string;
  context?: ReactNode;
  onOpen?: () => void;
  onDelete?: () => void;
}

export function HistoryTableRow({
  plant,
  finding,
  confidence,
  date,
  context,
  onOpen,
  onDelete,
}: HistoryTableRowProps) {
  return (
    <tr className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-2xl border border-border bg-surface/85 p-3 text-sm text-text shadow-result transition-colors hover:bg-primary-light/40 sm:p-4 md:table-row md:rounded-none md:border-0 md:border-t md:bg-transparent md:p-0 md:shadow-none">
      <td className="col-span-2 min-w-0 md:col-span-1 md:px-4 md:py-3">
        <span className="mb-1 block text-xs text-muted md:hidden">Plant</span>
        {onOpen ? (
          <button
            type="button"
            onClick={onOpen}
            className="truncate text-left font-semibold text-text hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {plant}
          </button>
        ) : (
          <span className="font-semibold">{plant}</span>
        )}
      </td>
      <td className="min-w-0 md:px-4 md:py-3">
        <span className="mb-1 block text-xs text-muted md:hidden">Finding</span>
        <span className="block truncate">{finding}</span>
      </td>
      <td className="md:px-4 md:py-3">
        <span className="mb-1 block text-xs text-muted md:hidden">Confidence</span>
        <Badge variant="confidence">{confidence}%</Badge>
      </td>
      <td className="md:px-4 md:py-3">
        <span className="mb-1 block text-xs text-muted md:hidden">Date</span>
        {date}
      </td>
      <td className="min-w-0 md:px-4 md:py-3">
        <span className="mb-1 block text-xs text-muted md:hidden">Context</span>
        {context ?? <span className="text-muted">—</span>}
      </td>
      {onDelete && (
        <td className="col-span-2 flex items-center justify-end md:col-span-1 md:px-4 md:py-3">
          <IconButton
            label={`Delete ${plant} diagnosis`}
            variant="ghost"
            size="xs"
            onClick={onDelete}
          >
            <svg
              aria-hidden="true"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
            </svg>
          </IconButton>
        </td>
      )}
    </tr>
  );
}

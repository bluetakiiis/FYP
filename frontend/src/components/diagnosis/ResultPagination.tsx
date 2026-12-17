import { IconButton } from "@/components/ui/IconButton";

export interface ResultPaginationProps {
  currentIndex: number;
  total: number;
  onChange: (index: number) => void;
  label?: string;
}

export function ResultPagination({
  currentIndex,
  total,
  onChange,
  label = "Result",
}: ResultPaginationProps) {
  if (total < 1) return null;

  let safeIndex = currentIndex;
  if (safeIndex < 0) safeIndex = 0;
  if (safeIndex > total - 1) safeIndex = total - 1;

  return (
    <nav
      aria-label={`${label} pagination`}
      className="flex items-center justify-between gap-3"
    >
      <span aria-live="polite" className="text-sm text-muted">
        {label} {safeIndex + 1} of {total}
      </span>
      <div className="flex items-center gap-2">
        <IconButton
          label={`Previous ${label.toLowerCase()}`}
          variant="outline"
          size="xs"
          disabled={safeIndex === 0}
          onClick={() => onChange(safeIndex - 1)}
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
        </IconButton>
        <IconButton
          label={`Next ${label.toLowerCase()}`}
          variant="outline"
          size="xs"
          disabled={safeIndex === total - 1}
          onClick={() => onChange(safeIndex + 1)}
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
            <path d="m9 18 6-6-6-6" />
          </svg>
        </IconButton>
      </div>
    </nav>
  );
}


import { useId, type InputHTMLAttributes, type ReactNode } from "react";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> {
  id?: string;
  label: ReactNode;
  description?: ReactNode;
  error?: string;
}

export function Checkbox({
  id,
  label,
  description,
  error,
  className = "",
  ...inputProps
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  let describedBy = "";

  if (descriptionId) describedBy = descriptionId;
  if (errorId) {
    describedBy = describedBy ? `${describedBy} ${errorId}` : errorId;
  }

  return (
    <div className={`grid gap-1 ${className}`}>
      <label
        htmlFor={inputId}
        className={`inline-flex w-fit items-start gap-2 text-sm text-text ${
          inputProps.disabled ? "cursor-not-allowed" : "cursor-pointer"
        }`}
      >
        <span className="relative mt-0.5 size-[18px] shrink-0">
          <input
            {...inputProps}
            id={inputId}
            type="checkbox"
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={describedBy || undefined}
            className={`peer absolute inset-0 size-full appearance-none rounded-md border bg-surface transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background checked:border-primary checked:bg-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-checkbox-border ${
              error ? "border-input-error outline outline-input-error" : "border-checkbox-border"
            }`}
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto size-3 text-primary-dark opacity-0 transition-opacity peer-checked:opacity-100"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <span>{label}</span>
      </label>

      {description && (
        <p id={descriptionId} className="pl-8 text-xs text-muted">
          {description}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="pl-8 text-xs text-input-error">
          {error}
        </p>
      )}
    </div>
  );
}

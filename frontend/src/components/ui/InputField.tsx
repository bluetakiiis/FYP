"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";

export type InputStatus = "success" | "warning" | "error" | "info";

export interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> {
  id?: string;
  label: string;
  labelAction?: ReactNode;
  type?: "text" | "email" | "password";
  description?: string;
  status?: InputStatus;
  message?: string;
  showPasswordToggle?: boolean;
}

const statusInputClasses: Record<InputStatus, string> = {
  success: "ring-success focus-visible:ring-2 focus-visible:ring-success",
  warning: "ring-warning focus-visible:ring-2 focus-visible:ring-warning",
  error: "ring-input-error focus-visible:ring-2 focus-visible:ring-input-error",
  info: "ring-info focus-visible:ring-2 focus-visible:ring-info",
};

const statusTextClasses: Record<InputStatus, string> = {
  success: "text-success",
  warning: "text-warning",
  error: "text-input-error",
  info: "text-info",
};

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {visible ? (
        <>
          <path d="M3 3 21 21" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3.1 3.9" />
          <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.6" />
        </>
      ) : (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export function InputField({
  id,
  label,
  labelAction,
  type = "text",
  description,
  status,
  message,
  showPasswordToggle = false,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...inputProps
}: InputFieldProps) {
  const generatedId = useId();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const messageId = message ? `${inputId}-message` : undefined;

  const describedBy = [
    ariaDescribedBy,
    descriptionId,
    messageId,
  ].filter(Boolean).join(" ");

  const inputType =
    type === "password" && passwordVisible ? "text" : type;
  const canTogglePassword = showPasswordToggle && type === "password";

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={inputId}
          className="text-xs font-bold text-input-label"
        >
          {label}
          {inputProps.required && (
            <span aria-hidden="true" className="ml-1 text-error">
              *
            </span>
          )}
        </label>
        {labelAction}
      </div>

      {description && (
        <p id={descriptionId} className="-mt-1 text-xs text-muted">
          {description}
        </p>
      )}

      <div className="relative">
        <input
          {...inputProps}
          id={inputId}
          type={inputType}
          aria-invalid={status === "error" || undefined}
          aria-describedby={describedBy || undefined}
          className={`w-full rounded-2xl bg-surface/75 px-4 py-3 text-sm text-text outline-none ring-1 ring-inset ring-input-border transition placeholder:text-input-placeholder focus-visible:ring-2 focus-visible:ring-input-focus disabled:cursor-not-allowed disabled:opacity-60 disabled:ring-0 ${
            status ? statusInputClasses[status] : ""
          } ${canTogglePassword ? "pr-12" : ""} ${className}`}
        />

        {canTogglePassword && (
          <button
            type="button"
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            aria-pressed={passwordVisible}
            onClick={() => setPasswordVisible((visible) => !visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <EyeIcon visible={passwordVisible} />
          </button>
        )}
      </div>

      {message && (
        <p
          id={messageId}
          role={status === "error" ? "alert" : "status"}
          className={`text-xs ${status ? statusTextClasses[status] : "text-muted"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

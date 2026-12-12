"use client";

import { useId, useState, type InputHTMLAttributes } from "react";

export type InputStatus = "success" | "warning" | "error" | "info";

export interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> {
  id?: string;
  label: string;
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

export function InputField({
  id,
  label,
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
  ]
    .filter(Boolean)
    .join(" ");
  const inputType =
    type === "password" && passwordVisible ? "text" : type;

  return (
    <div className="grid gap-2">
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
          className={[
            "w-full rounded-2xl bg-surface/75 px-4 py-3 text-sm text-text outline-none ring-1 ring-inset ring-input-border transition placeholder:text-input-placeholder focus-visible:ring-2 focus-visible:ring-input-focus disabled:cursor-not-allowed disabled:opacity-60 disabled:ring-0",
            status
              ? statusInputClasses[status]
              : "",
            showPasswordToggle && type === "password" ? "pr-16" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        />
        {showPasswordToggle && type === "password" && (
          <button
            type="button"
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            aria-pressed={passwordVisible}
            onClick={() => setPasswordVisible((visible) => !visible)}
            className="absolute inset-y-0 right-3 my-auto h-fit rounded px-1 text-xs font-semibold text-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {passwordVisible ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {message && (
        <p
          id={messageId}
          role={status === "error" ? "alert" : "status"}
          className={[
            "text-xs",
            status ? statusTextClasses[status] : "text-muted",
          ].join(" ")}
        >
          {message}
        </p>
      )}
    </div>
  );
}

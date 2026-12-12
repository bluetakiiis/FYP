import type { HTMLAttributes } from "react";

export type BadgeVariant =
  | "confidence"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "optional"
  | "neutral"
  | "weather-neutral"
  | "weather-supporting"
  | "weather-insufficient";

const variantClasses: Record<BadgeVariant, string> = {
  confidence: "bg-primary-light text-primary-dark",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  error: "bg-error-subtle text-error",
  info: "bg-info-subtle text-info",
  optional: "bg-primary-light text-muted",
  neutral: "bg-surface text-muted border border-border",
  "weather-neutral": "bg-weather-neutral-bg text-weather-neutral-text",
  "weather-supporting":
    "bg-weather-supporting-bg text-weather-supporting-text",
  "weather-insufficient":
    "bg-weather-insufficient-bg text-weather-insufficient-text",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
}

export function Badge({
  variant = "neutral",
  size = "sm",
  className = "",
  ...props
}: BadgeProps) {
  const sizeClasses =
    size === "md" ? "px-3 py-1.5 text-xs" : "px-2.5 py-1 text-[11px]";

  return (
    <span
      {...props}
      className={[
        "inline-flex w-fit items-center gap-1.5 rounded-full font-semibold",
        variantClasses[variant],
        sizeClasses,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

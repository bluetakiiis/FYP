import type { ReactNode } from "react";

export interface SettingsRowProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function SettingsRow({
  title,
  description,
  icon,
  children,
  className = "",
}: SettingsRowProps) {
  return (
    <div
      className={[
        "flex flex-col gap-3 border-b border-border py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex min-w-0 items-start gap-3">
        {icon && (
          <span
            className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary-dark"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="font-medium text-text">{title}</h3>
          {description && (
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {description}
            </p>
          )}
        </div>
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          {children}
        </div>
      )}
    </div>
  );
}

import type { ReactNode } from "react";

export interface TutorialTipProps {
  step: number | string;
  title: string;
  description: string;
  icon?: ReactNode;
  variant?: "card" | "plain";
  className?: string;
}

export function TutorialTip({
  step,
  title,
  description,
  icon,
  variant = "card",
  className = "",
}: TutorialTipProps) {
  const isPlain = variant === "plain";

  const containerClasses = isPlain
    ? "items-center bg-surface px-6 py-5"
    : "rounded-26 border border-border/70 bg-surface/85 p-5 shadow-result backdrop-blur-xl sm:items-center sm:p-6";

  const stepClasses = isPlain
    ? "text-[13px] font-bold leading-5 text-primary"
    : "text-[10px] font-bold uppercase tracking-[0.14em] text-primary";

  const titleClasses = isPlain
    ? "text-xl font-bold leading-6 text-text"
    : "text-base font-semibold text-text";

  const descriptionClasses = isPlain
    ? "text-[13px] leading-5 text-muted"
    : "text-sm leading-relaxed text-muted";

  return (
    <article
      className={`flex flex-col gap-3 text-center ${containerClasses} ${className}`}
    >
      {icon && (
        <span className="inline-flex size-10 items-center justify-center self-center rounded-full bg-primary-light text-primary-dark">
          {icon}
        </span>
      )}

      <span className={stepClasses} aria-label={`Step ${step}`}>
        {String(step).padStart(2, "0")}
      </span>

      <h3 className={titleClasses}>{title}</h3>

      <p className={descriptionClasses}>{description}</p>
    </article>
  );
}

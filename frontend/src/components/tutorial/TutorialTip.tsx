import type { ReactNode } from "react";

export interface TutorialTipProps {
  step: number | string;
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

export function TutorialTip({
  step,
  title,
  description,
  icon,
  className = "",
}: TutorialTipProps) {
  return (
    <article
      className={[
        "flex flex-col gap-3 rounded-26 border border-border/70 bg-surface/85 p-5 text-center shadow-result backdrop-blur-xl sm:items-center sm:p-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {icon && (
        <span className="inline-flex size-10 items-center justify-center self-center rounded-full bg-primary-light text-primary-dark">
          {icon}
        </span>
      )}
      <span
        className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary"
        aria-label={`Step ${step}`}
      >
        {String(step).padStart(2, "0")}
      </span>
      <h3 className="text-base font-semibold text-text">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </article>
  );
}

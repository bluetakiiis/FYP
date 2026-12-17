import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  variant?: "default" | "local" | "gemini" | "weather";
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}

export function Card({
  variant = "default",
  title,
  description,
  children,
  className = "",
  ...props
}: CardProps) {
  const variantClasses = {
    default: "border-border/70 bg-surface/85 text-text shadow-result",
    local: "border-transparent bg-diagnosis-local text-text shadow-result",
    gemini: "border-transparent bg-diagnosis-gemini text-text shadow-result",
    weather:
      "border-transparent bg-diagnosis-weather text-weather shadow-weather-card",
  };
  const descriptionClasses =
    variant === "weather" ? "text-weather-copy" : "text-muted";
  const titleColor = variant === "weather" ? "text-weather" : "";

  return (
    <section
      {...props}
      className={`rounded-26 border p-5 backdrop-blur-xl sm:p-6 ${variantClasses[variant]} ${className}`}
    >
      {(title || description) && (
        <header className="mb-4">
          {title && (
            <h2 className={`text-lg font-semibold ${titleColor}`}>{title}</h2>
          )}
          {description && (
            <p className={`mt-1 text-sm leading-relaxed ${descriptionClasses}`}>
              {description}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}

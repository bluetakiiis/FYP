export type ButtonVariant =
  | "primary"
  | "primary-mid"
  | "secondary"
  | "dark"
  | "destructive"
  | "destructive-primary"
  | "outline"
  | "ghost"
  | "link";

export type ButtonSize = "xs" | "sm" | "md" | "lg";

export const buttonBaseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed";

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-dark shadow-primary-button hover:bg-primary-hover active:brightness-95",
  "primary-mid":
    "bg-primary-mid text-surface hover:bg-primary-deep active:brightness-95",
  secondary:
    "bg-primary-light text-primary-dark hover:bg-primary-soft active:brightness-95",
  dark: "bg-primary-dark text-surface hover:brightness-110 active:brightness-95",
  destructive:
    "bg-error-subtle text-error hover:brightness-95 active:brightness-90",
  "destructive-primary":
    "bg-input-error text-surface hover:brightness-95 active:brightness-90",
  outline:
    "border border-border bg-surface/70 text-text hover:bg-surface active:bg-primary-light",
  ghost:
    "bg-transparent text-primary-mid hover:bg-primary-light active:bg-primary-soft",
  link: "bg-transparent text-primary-deep underline-offset-4 hover:underline active:opacity-80",
};

export const buttonSizeClasses: Record<ButtonSize, string> = {
  xs: "min-h-8 px-3 text-xs",
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-5 text-sm",
  lg: "min-h-14 px-6 text-base",
};

export const iconButtonSizeClasses: Record<ButtonSize, string> = {
  xs: "size-9",
  sm: "size-10",
  md: "size-12",
  lg: "size-14",
};

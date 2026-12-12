import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  buttonBaseClasses,
  buttonVariantClasses,
  iconButtonSizeClasses,
  type ButtonSize,
  type ButtonVariant,
} from "./buttonStyles";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function IconButton({
  label,
  variant = "ghost",
  size = "sm",
  className = "",
  type = "button",
  children,
  ...props
}: IconButtonProps) {
  const classes = [
    buttonBaseClasses,
    buttonVariantClasses[variant],
    iconButtonSizeClasses[size],
    "shrink-0 p-0 disabled:opacity-40 disabled:shadow-none",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={classes}
    >
      {children}
    </button>
  );
}

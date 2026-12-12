"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export interface NavigationItemProps {
  href: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}

function isCurrentRoute(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function NavigationItem({
  href,
  label,
  icon,
  active,
  disabled = false,
  className = "",
}: NavigationItemProps) {
  const pathname = usePathname();
  const isActive = active ?? isCurrentRoute(pathname, href);
  const stateClasses = disabled
    ? "cursor-not-allowed text-muted opacity-50"
    : isActive
      ? "bg-navigation-active text-primary-dark shadow-sm"
      : "text-primary-dark/75 hover:bg-navigation-hover hover:text-primary-dark active:bg-navigation-active";
  const classes = [
    "inline-flex min-h-10 min-w-[58px] flex-col items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[9px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-w-[92px] sm:flex-row sm:gap-2 sm:px-4 sm:py-3 sm:text-xs",
    stateClasses,
    disabled ? "pointer-events-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (disabled) {
    return (
      <span className={classes} aria-disabled="true">
        {icon}
        {label}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={classes}
    >
      {icon}
      {label}
    </Link>
  );
}

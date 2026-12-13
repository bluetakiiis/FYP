"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { NavigationItem, type NavigationItemProps } from "./NavigationItem";

export interface NavbarProps {
  items: NavigationItemProps[];
  brand?: ReactNode;
  brandHref?: string;
  diagnosisHref?: string | null;
  diagnosisLabel?: string;
  accountHref?: string | null;
  trailing?: ReactNode;
  className?: string;
}

function NavbarIcon({ name }: { name: "history" | "tutorial" | "profile" | "plus" }) {
  const sharedProps = {
    "aria-hidden": true as const,
    className: "size-[18px] shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "history") {
    return (
      <svg {...sharedProps}>
        <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }

  if (name === "tutorial") {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m10 9 5 3-5 3z" />
      </svg>
    );
  }

  if (name === "plus") {
    return (
      <svg {...sharedProps}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

function getNavigationIcon(href: string) {
  const route = href.replace(/\/+$/, "");
  if (route.endsWith("/history")) return <NavbarIcon name="history" />;
  if (route.endsWith("/tutorial")) return <NavbarIcon name="tutorial" />;
  return undefined;
}

export function Navbar({
  items,
  brand = "LeafLine",
  brandHref = "/",
  diagnosisHref = "/upload",
  diagnosisLabel = "New diagnosis",
  accountHref = "/account",
  trailing,
  className = "",
}: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full transition-colors duration-200",
        scrolled
          ? "header-scroll-glass border-b border-transparent"
          : "border-b border-transparent bg-transparent",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-y-3 px-5 py-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-y-0 sm:px-8">
        <Link
          href={brandHref}
          className="group inline-flex min-h-10 items-center gap-3 py-2 text-text transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:col-start-1"
        >
          <Image
            src="/Logo.svg"
            alt=""
            aria-hidden="true"
            width={29}
            height={26}
            className="h-7 w-auto shrink-0"
          />
          <span className="text-xl font-bold tracking-tight sm:text-2xl">
            {brand}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="col-span-2 row-start-2 flex justify-center sm:col-span-1 sm:col-start-2 sm:row-start-1"
        >
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-navigation-pill-border bg-navigation-pill p-2 shadow-navigation backdrop-blur-2xl sm:gap-2 sm:p-2.5">
            {items.map((item) => (
              <NavigationItem
                key={item.href}
                {...item}
                icon={
                  item.icon === undefined
                    ? getNavigationIcon(item.href)
                    : item.icon
                }
              />
            ))}
            {diagnosisHref && (
              <>
                <span
                  aria-hidden="true"
                  className="mx-0.5 h-7 w-px shrink-0 bg-primary-dark/15 sm:mx-1"
                />
                <Link
                  href={diagnosisHref}
                  aria-label={diagnosisLabel}
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary-dark px-4 py-3 text-[10px] font-bold text-background shadow-md transition hover:bg-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-2 sm:px-5 sm:text-xs"
                >
                  <NavbarIcon name="plus" />
                  <span className="whitespace-nowrap max-[380px]:hidden">
                    {diagnosisLabel}
                  </span>
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-2 sm:col-start-3">
          {trailing}
          {accountHref && (
            <Link
              href={accountHref}
              aria-label="Open account"
              aria-current={pathname === accountHref ? "page" : undefined}
              className={[
                "flex size-12 items-center justify-center overflow-hidden rounded-full border border-navigation-account-border bg-navigation-account text-text shadow-account backdrop-blur-xl transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                pathname === accountHref
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <NavbarIcon name="profile" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

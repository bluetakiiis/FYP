"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NavigationItem } from "./NavigationItem";
import { Avatar } from "@/components/ui/Avatar";
import { useUserProfile } from "@/context/UserProfileContext";

function NavbarIcon({
  name,
}: {
  name: "history" | "tutorial" | "about" | "profile" | "plus";
}) {
  return (
    <svg
      aria-hidden="true"
      className="size-4.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "about" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </>
      )}
      {name === "history" && (
        <>
          <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {name === "tutorial" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="m10 9 5 3-5 3z" />
        </>
      )}
      {name === "plus" && <path d="M12 5v14M5 12h14" />}
      {name === "profile" && (
        <>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </>
      )}
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { profile } = useUserProfile();
  const [scrolled, setScrolled] = useState(false);
  const accountIsActive = pathname.startsWith("/account");
  const scrollClasses = scrolled
    ? "header-scroll-glass border-b border-transparent"
    : "border-b border-transparent bg-transparent";

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${scrollClasses}`}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-y-3 px-5 py-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-y-0 sm:px-8">
        <Link
          href="/"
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
            LeafLine
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="col-span-2 row-start-2 flex justify-center sm:col-span-1 sm:col-start-2 sm:row-start-1"
        >
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-navigation-pill-border bg-navigation-pill p-2 shadow-navigation backdrop-blur-2xl sm:gap-2 sm:p-2.5">
            <NavigationItem
              href="/tutorial"
              label="Tutorial"
              icon={<NavbarIcon name="tutorial" />}
            />

            <NavigationItem
              href="/history"
              label="History"
              icon={<NavbarIcon name="history" />}
            />

            <NavigationItem
              href="/about"
              label="About"
              icon={<NavbarIcon name="about" />}
            />

            <span
              aria-hidden="true"
              className="mx-0.5 h-7 w-px shrink-0 bg-primary-dark/15 sm:mx-1"
            />

            <Link
              href="/upload"
              aria-label="New diagnosis"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary-dark px-4 py-3 text-[10px] font-bold text-background shadow-md transition hover:bg-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-2 sm:px-5 sm:text-xs"
            >
              <NavbarIcon name="plus" />
              <span className="whitespace-nowrap max-[380px]:hidden">
                New diagnosis
              </span>
            </Link>
          </div>
        </nav>

        <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-2 sm:col-start-3">
          <Link
            href={profile ? "/account" : "/account/auth"}
            aria-label={profile ? "Open account" : "Sign in"}
            aria-current={accountIsActive ? "page" : undefined}
            className="flex items-center gap-2 text-sm font-semibold text-text transition hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span
              className={`flex size-12 items-center justify-center overflow-hidden rounded-full border border-navigation-account-border bg-navigation-account shadow-account backdrop-blur-xl ${
                accountIsActive
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : ""
              }`}
            >
              <Avatar
                name={profile?.name}
                src={profile?.photo || undefined}
                size={48}
              />
            </span>
            {!profile && <span>Sign in</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}

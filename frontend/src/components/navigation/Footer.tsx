"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AccountLegalModals, {
  type LegalTopic,
} from "@/components/account/AccountLegalModals";

const linkClass =
  "text-sm text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

const headingClass = "text-[11px] font-bold tracking-[1.4px] text-primary-mid";

export function Footer() {
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const currentYear = new Date().getFullYear();

    const timer = window.setTimeout(() => {
      setYear(currentYear);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <footer className="border-t border-border bg-background/85 text-muted">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
          <div className="grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-1">
              <p className="text-base font-semibold text-text">LeafLine</p>

              <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                A little more confidence in every growing season.
              </p>

              <p className="mt-2 text-xs leading-5 text-muted">
                For guidance, not a final diagnosis.
              </p>
            </div>

            {/* Explore */}
            <nav aria-label="Explore">
              <h2 className={headingClass}>EXPLORE</h2>

              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/upload" className={linkClass}>
                    Diagnosis
                  </Link>
                </li>

                <li>
                  <Link href="/tutorial" className={linkClass}>
                    Tutorial
                  </Link>
                </li>

                <li>
                  <Link href="/history" className={linkClass}>
                    History
                  </Link>
                </li>

                <li>
                  <Link href="/account" className={linkClass}>
                    Account
                  </Link>
                </li>
              </ul>
            </nav>

            {/* About */}
            <nav aria-label="About LeafLine">
              <h2 className={headingClass}>LEAFLINE</h2>

              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/about" className={linkClass}>
                    About us
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Legal */}
            <nav aria-label="Legal information">
              <h2 className={headingClass}>INFORMATION</h2>

              <ul className="mt-4 space-y-3">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTopic("terms")}
                    className={linkClass}
                  >
                    Terms & Conditions
                  </button>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() => setLegalTopic("privacy")}
                    className={linkClass}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          {/* Bottom */}
          <div className="mt-10 border-t border-border pt-5">
            <p className="text-xs text-muted">© {year ?? ""} LeafLine</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AccountLegalModals
        topic={legalTopic}
        onClose={() => setLegalTopic(null)}
      />
    </>
  );
}

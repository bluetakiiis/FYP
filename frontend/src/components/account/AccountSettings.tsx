"use client";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { ConfirmationModal } from "@/components/ui/ConfirmationModal";
import AccountLegalModals, {
  type LegalTopic,
} from "@/components/account/AccountLegalModals";
import { useRouter } from "next/navigation";
import { useUserProfile } from "@/context/UserProfileContext";

export default function AccountSettings() {
  const [informationTopic, setInformationTopic] = useState<LegalTopic>(null);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const router = useRouter();
  const { logOut } = useUserProfile();

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-10 pt-5 sm:px-8">
        <Link
          href="/account"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-text"
        >
          <span aria-hidden="true" className="text-2xl leading-none">‹</span>
          Back to profile
        </Link>

        <div className="mt-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-mid">
            Account
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-h1">
            Settings
          </h1>
          <p className="mt-3 text-sm text-muted">
            Manage your LeafLine account and preferences.
          </p>
        </div>

        <section className="mt-8 rounded-28 border border-border bg-surface p-5 sm:p-6">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
            Account and privacy
          </p>

          <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-text">Change Password</h2>
              <p className="mt-1 text-sm text-muted">Choose a new password</p>
            </div>
            <Link
              href="/account/settings/password"
              className="inline-flex items-center gap-2 self-start text-xs font-semibold text-text transition hover:text-primary-mid sm:self-center"
            >
              Change Password
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>

          <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-text">Terms and Conditions</h2>
              <p className="mt-1 text-sm text-muted">
                Read the terms for using LeafLine
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInformationTopic("terms")}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold text-text transition hover:text-primary-mid sm:self-center"
            >
              Terms and Conditions
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-3 border-b border-border py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-text">Privacy Policy</h2>
              <p className="mt-1 text-sm text-muted">
                Learn how LeafLine handles your photo and history
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInformationTopic("privacy")}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold text-text transition hover:text-primary-mid sm:self-center"
            >
              Privacy Policy
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-error">Log out</h2>
              <p className="mt-1 text-sm text-muted">
                Sign out of your LeafLine account
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowLogoutConfirmation(true)}
              className="inline-flex min-h-10 items-center justify-center self-start rounded-full border border-border bg-surface/70 px-4 text-sm font-semibold text-text transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:self-center"
            >
              Log out
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <AccountLegalModals
        topic={informationTopic}
        onClose={() => setInformationTopic(null)}
      />
      <ConfirmationModal
        open={showLogoutConfirmation}
        title="Log out?"
        description="Are you sure you want to log out of your LeafLine account?"
        cancelText="Cancel"
        confirmText="Log out"
        destructive
        onClose={() => setShowLogoutConfirmation(false)}
        onConfirm={() => {
          setShowLogoutConfirmation(false);
          logOut();
          router.replace("/account/auth");
        }}
      />
    </div>
  );
}

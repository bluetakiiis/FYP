"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";

export default function ChangePassword() {
  const [message, setMessage] = useState("");

  function submitPasswordChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (formData.get("newPassword") !== formData.get("confirmPassword")) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "The passwords match, but password updates are not connected to an authentication service yet.",
    );
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-10 pt-5 sm:px-8">
        <Link
          href="/account/settings"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-text"
        >
          <span aria-hidden="true" className="text-2xl leading-none">‹</span>
          Back to settings
        </Link>

        <div className="mt-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-mid">
            Settings
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-h1">
            Change password
          </h1>
          <p className="mt-3 text-sm text-muted">
            Update the password linked to access your LeafLine account.
          </p>
        </div>

        <section className="mx-auto mt-8 max-w-3xl rounded-32 bg-primary-light/80 p-6 shadow-result backdrop-blur-xl sm:p-8">
          <form onSubmit={submitPasswordChange} className="grid gap-4">
            <InputField
              label="Current password"
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="rounded-full! bg-surface! py-2!"
              showPasswordToggle
              required
            />
            <InputField
              label="New password"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="Enter your password"
              className="rounded-full! bg-surface! py-2!"
              showPasswordToggle
              required
            />
            <InputField
              label="Confirm new password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="Enter your password"
              className="rounded-full! bg-surface! py-2!"
              showPasswordToggle
              required
            />
            {message && (
              <p role="status" className="text-sm text-muted">
                {message}
              </p>
            )}
            <Button type="submit" className="w-full">
              Update password
            </Button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}

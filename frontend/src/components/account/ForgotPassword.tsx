"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";

export default function ForgotPassword() {
  const [message, setMessage] = useState("");

  function submitResetRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Password reset is not connected to an authentication service yet. No email has been sent.",
    );
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-10 pt-5 sm:px-8">
        <Link
          href="/account/auth"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-text"
        >
          <span aria-hidden="true" className="text-2xl leading-none">‹</span>
          Back to sign in
        </Link>

        <section className="mx-auto mt-8 max-w-xl rounded-32 bg-primary-light/80 p-6 shadow-result backdrop-blur-xl sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            LeafLine account
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
            Reset your password
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-text-soft">
            Enter the email address linked to your LeafLine account.
          </p>

          <form onSubmit={submitResetRequest} className="mt-6 grid gap-4">
            <InputField
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="rounded-full! bg-surface! py-2!"
              required
            />
            {message && (
              <p role="status" className="text-sm text-muted">
                {message}
              </p>
            )}
            <Button type="submit" className="w-full">
              Send reset link
            </Button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}

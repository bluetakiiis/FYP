"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import AccountLegalModals, {
  type LegalTopic,
} from "@/components/account/AccountLegalModals";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { InputField } from "@/components/ui/InputField";

type AuthMode = "signin" | "register";

export default function AccountAuth() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [passwordError, setPasswordError] = useState("");
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);
  const [formMessage, setFormMessage] = useState("");

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage("");

    if (mode === "register") {
      const formData = new FormData(event.currentTarget);
      if (formData.get("password") !== formData.get("confirmPassword")) {
        setPasswordError("Passwords do not match.");
        return;
      }
    }

    setPasswordError("");
    setFormMessage(
      "Authentication is not connected yet. Your details have not been submitted.",
    );
  }

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setPasswordError("");
    setFormMessage("");
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-10 pt-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-text"
        >
          <span aria-hidden="true" className="text-2xl leading-none">‹</span>
          Back to home
        </Link>

        <section className="mx-auto mt-8 max-w-xl rounded-32 bg-primary-light/80 p-6 shadow-result backdrop-blur-xl sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            LeafLine account
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
            {mode === "signin"
              ? "Want to save your history?"
              : "Create an account"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-text-soft">
            Sign in or create an account to revisit your checks and keep your
            garden&apos;s progress together.
          </p>

          <button
            type="button"
            onClick={() =>
              setFormMessage(
                "Google sign-in is not connected yet. No sign-in request was made.",
              )
            }
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-surface px-5 py-3.5 text-sm font-bold text-text shadow-account transition hover:bg-background"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-white font-bold text-[#4285F4]">
              G
            </span>
            Continue with Google
          </button>

          <div className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
            <span className="h-px flex-1 bg-border" />
            or use email
            <span className="h-px flex-1 bg-border" />
          </div>

          <div
            role="tablist"
            aria-label="Account access"
            className="mt-6 grid grid-cols-2 rounded-full bg-primary-light/80 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signin"}
              onClick={() => changeMode("signin")}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                mode === "signin"
                  ? "bg-surface text-text shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              onClick={() => changeMode("register")}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                mode === "register"
                  ? "bg-surface text-text shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={submitForm} className="mt-5 grid gap-4">
            {mode === "register" && (
              <InputField
                label="Your name"
                name="name"
                autoComplete="name"
                className="rounded-full! bg-surface! py-2!"
                required
              />
            )}
            <InputField
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="rounded-full! bg-surface! py-2!"
              required
            />
            <InputField
              id="account-password"
              label="Password"
              name="password"
              type="password"
              autoComplete={
                mode === "register" ? "new-password" : "current-password"
              }
              minLength={8}
              placeholder="Enter your password"
              className="rounded-full! bg-surface! py-2!"
              showPasswordToggle
              required
            />
            {mode === "register" && (
              <InputField
                label="Confirm password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                minLength={8}
                placeholder="Enter your password"
                className="rounded-full! bg-surface! py-2!"
                showPasswordToggle
                required
              />
            )}
            {mode === "signin" ? (
              <div className="flex items-center justify-between gap-3">
                <Checkbox
                  name="rememberMe"
                  label={<span className="leading-6.5">Remember me</span>}
                />
                <Link
                  href="/account/auth/forgot-password"
                  className="text-xs font-semibold text-text hover:text-primary-mid"
                >
                  Forgot password?
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-x-1 text-sm text-text-soft">
                <Checkbox
                  name="termsAccepted"
                  aria-label="I agree to the Terms and Conditions and Privacy Policy"
                  label={
                    <span className="leading-6.5 text-text-soft">
                      I agree to the
                    </span>
                  }
                  required
                />
                <button
                  type="button"
                  onClick={() => setLegalTopic("terms")}
                  className="font-semibold text-primary-deep underline underline-offset-2 hover:text-text"
                >
                  Terms and Conditions
                </button>
                <span>and</span>
                <button
                  type="button"
                  onClick={() => setLegalTopic("privacy")}
                  className="font-semibold text-primary-deep underline underline-offset-2 hover:text-text"
                >
                  Privacy Policy
                </button>
              </div>
            )}
            {passwordError && (
              <p role="alert" className="text-sm text-error">
                {passwordError}
              </p>
            )}
            {formMessage && (
              <p role="status" className="text-sm text-muted">
                {formMessage}
              </p>
            )}
            <Button type="submit" className="mt-1 w-full">
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>
        </section>
      </main>

      <Footer />
      <AccountLegalModals
        topic={legalTopic}
        onClose={() => setLegalTopic(null)}
      />
    </div>
  );
}

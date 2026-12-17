"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { EditableAvatar } from "@/components/ui/EditableAvatar";
import { ConfirmationModal } from "@/components/ui/ConfirmationModal";
import { InputField } from "@/components/ui/InputField";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { useRouter } from "next/navigation";
import { useUserProfile } from "@/context/UserProfileContext";


export default function AccountProfile() {
  const { profile, updateProfile, logOut } = useUserProfile();
  const [nameInput, setNameInput] = useState(profile?.name || "");
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const router = useRouter();

  const name = profile?.name || "Guest";

  useEffect(() => {
    setNameInput(profile?.name || "");
  }, [profile?.name]);

  function selectAvatar(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({
        name: profile?.name || name,
        email: profile?.email || "",
        photo: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
  }

  function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const updatedName = nameInput.trim();
    if (!updatedName) return;

    updateProfile({
      name: updatedName,
      email: profile?.email || "",
      photo: profile?.photo || "",
    });
    setNameInput(updatedName);
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-mid">
            Account
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-h1">
            Your LeafLine profile
          </h1>
        </div>

        <section className="mt-8 grid gap-6 rounded-32 bg-primary-light/80 p-6 shadow-result backdrop-blur-xl sm:grid-cols-[96px_minmax(0,1fr)] sm:items-center sm:gap-8 sm:p-9">
          <div className="grid justify-items-center gap-3">
            <EditableAvatar
              name={profile?.name}
              src={profile?.photo || undefined}
              size={96}
              onFileSelect={selectAvatar}
            />
            <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-primary-mid">
              LeafLine member
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-text">{name}</h2>
            <p className="mt-1 text-sm text-muted">{profile?.email || "Email not connected"}</p>

            <form
              onSubmit={saveName}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end"
            >
              <div className="flex-1">
                <InputField
                  id="display-name"
                  label="Display name"
                  name="displayName"
                  autoComplete="name"
                  value={nameInput}
                  onChange={(event) => setNameInput(event.currentTarget.value)}
                  className="rounded-16! bg-surface! py-2!"
                  required
                />
              </div>
              <button
                type="submit"
                className="min-h-10 shrink-0 rounded-full bg-primary-mid px-4 text-sm font-semibold text-surface transition hover:bg-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Save changes
              </button>
            </form>
          </div>
        </section>

        <Link
          href="/account/settings"
          className="mt-5 flex min-h-22 items-center justify-between gap-4 rounded-28 bg-neutral-soft/80 px-6 py-5 transition hover:bg-neutral-soft sm:px-7"
        >
          <span className="font-semibold text-text">Settings</span>
          <span className="inline-flex items-center gap-3 text-sm font-semibold text-text-soft">
            Settings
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
          </span>
        </Link>

        <section className="mt-5 flex flex-col gap-4 rounded-28 bg-neutral-soft/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="font-semibold text-text">Ready to leave LeafLine?</p>
            <p className="mt-1 text-sm text-muted">
              You can sign in again whenever you&apos;re ready.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowLogoutConfirmation(true)}
            className="inline-flex min-h-10 shrink-0 items-center justify-center self-start rounded-full border border-border bg-surface/70 px-4 text-sm font-semibold text-text transition hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:self-center"
          >
            Log out
          </button>
        </section>
      </main>

      <Footer />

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

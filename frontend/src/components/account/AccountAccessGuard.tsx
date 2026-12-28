"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useUserProfile } from "@/context/UserProfileContext";

export function AccountAccessGuard({ children }: { children: ReactNode }) {
  const { profile } = useUserProfile();
  const router = useRouter();

  useEffect(() => {
    if (!profile) {
      router.replace("/account/auth");
    }
  }, [profile, router]);

  if (!profile) return null;

  return <>{children}</>;
}

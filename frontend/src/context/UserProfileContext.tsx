"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type UserProfile = {
  name: string;
  email: string;
  photo: string;
};

type UserProfileContextType = {
  profile: UserProfile | null;
  updateProfile: (profile: UserProfile) => void;
  updatePhoto: (photo: string) => void;
  logOut: () => void;
};

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined);

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  function updateProfile(newProfile: UserProfile) {
    setProfile(newProfile);
  }

  function updatePhoto(photo: string) {
    if (!profile) return;
    setProfile({ ...profile, photo });
  }

  function logOut() {
    setProfile(null);
  }

  return (
    <UserProfileContext.Provider value={{ profile, updateProfile, updatePhoto, logOut }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const context = useContext(UserProfileContext);

  if (!context) {
    throw new Error("useUserProfile must be used inside UserProfileProvider");
  }

  return context;
}

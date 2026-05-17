"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ProfileData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface ProfileState {
  profile: ProfileData;
  updateProfile: (profile: ProfileData) => void;
}

export const defaultProfile: ProfileData = {
  name: "Victory Shopper",
  email: "shopper@example.com",
  phone: "+20 100 000 0000",
  address: "Cairo, Egypt",
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      updateProfile: (profile) => set({ profile }),
    }),
    {
      name: "victory-store-profile",
    },
  ),
);

"use client";

import { create } from "zustand";

type HydrationState = {
  hydrated: boolean;

  setHydrated: (
    state: boolean
  ) => void;
};

export const useHydrationStore =
  create<HydrationState>((set) => ({
    hydrated: false,

    setHydrated: (state) =>
      set({
        hydrated: state,
      }),
  }));
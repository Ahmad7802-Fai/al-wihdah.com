"use client";

import {
  useEffect,
  useState,
} from "react";

import { useAuthStore } from "@/stores/auth-store";

export function useAuth() {

  const [hydrated, setHydrated] =
    useState(false);

  const user =
    useAuthStore(
      (state) => state.user
    );

  const token =
    useAuthStore(
      (state) => state.token
    );

  useEffect(() => {

    useAuthStore.persist.rehydrate();

    setHydrated(true);

  }, []);

  return {
    user,
    token,
    hydrated,
  };
}




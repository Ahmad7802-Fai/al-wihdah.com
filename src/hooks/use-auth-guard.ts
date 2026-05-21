"use client";

import {
  useEffect,
} from "react";

import {
  useRouter,
} from "next/navigation";

import {
  useAuth,
} from "@/hooks/use-auth";

export function useAuthGuard() {

  const router =
    useRouter();

  const {
    token,
    hydrated,
    user,
  } = useAuth();

  useEffect(() => {

    /*
    |--------------------------------------------------------------------------
    | WAIT HYDRATION
    |--------------------------------------------------------------------------
    */

    if (!hydrated) {
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | REDIRECT IF NOT LOGIN
    |--------------------------------------------------------------------------
    */

    if (!token) {

      router.replace(
        "/login"
      );
    }

  }, [
    token,
    hydrated,
    router,
  ]);

  return {
    token,
    user,
    hydrated,
  };
}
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

import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const router =
    useRouter();

  const {
    token,
    hydrated,
  } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | REDIRECT LOGIN
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    if (
      hydrated &&
      !token
    ) {

      localStorage.setItem(
        "login_redirect",
        window.location.pathname
      );

      router.replace(
        "/login"
      );
    }

  }, [
    hydrated,
    token,
    router,
  ]);

  /*
  |--------------------------------------------------------------------------
  | WAIT HYDRATE
  |--------------------------------------------------------------------------
  */

  if (!hydrated) {
    return null;
  }

  /*
  |--------------------------------------------------------------------------
  | BLOCK
  |--------------------------------------------------------------------------
  */

  if (!token) {
    return null;
  }

  /*
  |--------------------------------------------------------------------------
  | SHELL
  |--------------------------------------------------------------------------
  */

  return (
    <DashboardShell>

      {children}

    </DashboardShell>
  );
}
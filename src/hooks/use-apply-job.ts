"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import {
  applyJob,
  checkCanApply,
} from "@/services/application-service";

/* =========================================================
   HOOK
========================================================= */

export function useJobApply(
  jobId: number
) {

  const router =
    useRouter();

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [checking, setChecking] =
    useState(true);

  const [applying, setApplying] =
    useState(false);

  const [status, setStatus] =
    useState<any>(null);

  /*
  |--------------------------------------------------------------------------
  | GET TOKEN
  |--------------------------------------------------------------------------
  */

  function getToken() {

    if (
      typeof window ===
      "undefined"
    ) {
      return null;
    }

    const raw =
      localStorage.getItem(
        "alwihdah-auth"
      );

    if (!raw) {
      return null;
    }

    try {

      const parsed =
        JSON.parse(raw);

      return (
        parsed?.state?.token
      );

    } catch {

      return null;
    }
  }

  /*
  |--------------------------------------------------------------------------
  | CHECK
  |--------------------------------------------------------------------------
  */

  async function check() {

    try {

      setChecking(true);

      /*
      |--------------------------------------------------------------------------
      | AUTH GUARD
      |--------------------------------------------------------------------------
      */

      const token =
        getToken();

      if (!token) {

        router.push(
          `/login?redirect=/jobs/${jobId}/apply`
        );

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | API
      |--------------------------------------------------------------------------
      */

      const response =
        await checkCanApply(
          jobId
        );

      setStatus(
        response?.data
      );

    } catch (error: any) {

      /*
      |--------------------------------------------------------------------------
      | UNAUTHORIZED
      |--------------------------------------------------------------------------
      */

      if (
        error?.response?.status ===
        401
      ) {

        router.push(
          `/login?redirect=/jobs/${jobId}/apply`
        );

        return;
      }

      console.error(error);

    } finally {

      setChecking(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | APPLY
  |--------------------------------------------------------------------------
  */

  async function apply() {

    try {

      setApplying(true);

      /*
      |--------------------------------------------------------------------------
      | AUTH GUARD
      |--------------------------------------------------------------------------
      */

      const token =
        getToken();

      if (!token) {

        router.push(
          `/login?redirect=/jobs/${jobId}/apply`
        );

        return {
          success: false,
        };
      }

      /*
      |--------------------------------------------------------------------------
      | APPLY API
      |--------------------------------------------------------------------------
      */

      const response =
        await applyJob(
          jobId
        );

      await check();

      return {

        success: true,

        data:
          response?.data,
      };

    } catch (error: any) {

      /*
      |--------------------------------------------------------------------------
      | UNAUTHORIZED
      |--------------------------------------------------------------------------
      */

      if (
        error?.response?.status ===
        401
      ) {

        router.push(
          `/login?redirect=/jobs/${jobId}/apply`
        );

        return {
          success: false,
        };
      }

      return {

        success: false,

        message:
          error?.response?.data?.message ||
          "Apply failed",
      };

    } finally {

      setApplying(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | INIT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    check();

  }, [jobId]);

  return {

    checking,

    applying,

    status,

    apply,

    refetch: check,
  };
}
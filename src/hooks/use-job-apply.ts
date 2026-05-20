"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  applyJob,
  checkCanApply,
} from "@/services/application-service";

type ApplyStatus = {

  can_apply: boolean;

  code: string;

  message: string;

  requirements: {
    type: string;
    label: string;
    uploaded: boolean;
    verified: boolean;
  }[];
};

export function useJobApply(
  jobId: number
) {

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [loading, setLoading] =
    useState(true);

  const [applying, setApplying] =
    useState(false);

  const [status, setStatus] =
    useState<ApplyStatus | null>(
      null
    );

  /*
  |--------------------------------------------------------------------------
  | CHECK STATUS
  |--------------------------------------------------------------------------
  */

  async function check() {

    try {

      setLoading(true);

      /*
      |--------------------------------------------------------------------------
      | API
      |--------------------------------------------------------------------------
      */

      const response =
        await checkCanApply(
          jobId
        );

      /*
      |--------------------------------------------------------------------------
      | SET STATUS
      |--------------------------------------------------------------------------
      */

      setStatus(
        response
      );

    } catch (error) {

      console.error(
        "Check apply failed:",
        error
      );

      setStatus(null);

    } finally {

      setLoading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | APPLY JOB
  |--------------------------------------------------------------------------
  */

  async function apply() {

    try {

      setApplying(true);

      /*
      |--------------------------------------------------------------------------
      | API
      |--------------------------------------------------------------------------
      */

      const response =
        await applyJob(
          jobId
        );

      /*
      |--------------------------------------------------------------------------
      | REFRESH STATUS
      |--------------------------------------------------------------------------
      */

      await check();

      return {

        success: true,

        data:
          response,
      };

    } catch (error: any) {

      console.error(
        "Apply failed:",
        error
      );

      return {

        success: false,

        message:

          error?.response?.data?.message

          ||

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

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    loading,

    applying,

    status,

    /*
    |--------------------------------------------------------------------------
    | ACTIONS
    |--------------------------------------------------------------------------
    */

    apply,

    refetch:
      check,
  };
}
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getJobDetail,
} from "@/services/job-service";

export function useJobDetail(
  id?: number | string
) {

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [job, setJob] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  /*
  |--------------------------------------------------------------------------
  | FETCH
  |--------------------------------------------------------------------------
  */

  const fetchJob =
    useCallback(async () => {

      if (!id) {
        return;
      }

      try {

        setLoading(true);

        const response =
          await getJobDetail(
            id
          );

        setJob(
          response?.data || null
        );

      } catch (error) {

        console.error(error);

        setJob(null);

      } finally {

        setLoading(false);
      }
    }, [id]);

  /*
  |--------------------------------------------------------------------------
  | INIT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    fetchJob();

  }, [fetchJob]);

  /*
  |--------------------------------------------------------------------------
  | EXPORTS
  |--------------------------------------------------------------------------
  */

  return {

    job,

    loading,

    refetch:
      fetchJob,
  };
}
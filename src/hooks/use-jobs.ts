"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  getJobs,
} from "@/services/job-service";

export function useJobs() {

  const [jobs, setJobs] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function fetchJobs() {

    try {

      setLoading(true);

      const response =
        await getJobs();

      setJobs(
        response?.data || []
      );

    } catch (error) {

      console.error(error);

      setJobs([]);

    } finally {

      setLoading(false);
    }
  }

  useEffect(() => {

    fetchJobs();

  }, []);

  return {

    jobs,

    loading,

    refetch:
      fetchJobs,
  };
}
"use client";

import { useEffect, useState } from "react";

import {
  getMyProfile,
  updateMyProfile,
} from "@/services/candidate-service";

export function useProfile() {

  const [profile, setProfile] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function fetchProfile() {

    try {

      setLoading(true);

      const response =
        await getMyProfile();

      setProfile(
        response.data
      );

    } catch (error: any) {

      console.log(error);

      setError(
        error?.response?.data?.message ||
        "Failed load profile"
      );

    } finally {

      setLoading(false);
    }
  }

  async function saveProfile(
    payload: any
  ) {

    try {

      setSaving(true);

      const response =
        await updateMyProfile(
          payload
        );

      setProfile(
        response.data
      );

      return {
        success: true,
      };

    } catch (error: any) {

      console.log(error);

      return {
        success: false,

        message:
          error?.response?.data?.message ||
          "Failed update profile",
      };

    } finally {

      setSaving(false);
    }
  }

  useEffect(() => {

    fetchProfile();

  }, []);

  return {

    profile,

    loading,

    saving,

    error,

    saveProfile,

    refetch: fetchProfile,
  };
}



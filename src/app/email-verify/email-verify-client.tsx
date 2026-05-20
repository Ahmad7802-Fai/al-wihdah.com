"use client";

import axios from "axios";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

export default function EmailVerifyClient() {

  const params =
    useSearchParams();

  const router =
    useRouter();

  const [loading, setLoading] =
    useState(true);

  const [success, setSuccess] =
    useState(false);

  const [message, setMessage] =
    useState(
      "Verifying email..."
    );

  useEffect(() => {

    async function verify() {

      try {

        const id =
          params.get("id");

        const hash =
          params.get("hash");

        const expires =
          params.get("expires");

        const signature =
          params.get("signature");

        if (
          !id ||
          !hash ||
          !expires ||
          !signature
        ) {

          setSuccess(false);

          setMessage(
            "Invalid verification link"
          );

          return;
        }

        const response =
          await axios.get(

            `https://cloud.al-wihdah.com/api/auth/email/verify?id=${id}&hash=${hash}&expires=${expires}&signature=${signature}`
          );

        setSuccess(true);

        setMessage(

          response?.data?.message ||

          "Email verified successfully"
        );

        setTimeout(() => {

          router.push(
            "/login"
          );

        }, 1500);

      } catch (error: any) {

        setSuccess(false);

        setMessage(

          error?.response?.data?.message ||

          "Verification failed or expired"
        );

      } finally {

        setLoading(false);
      }
    }

    verify();

  }, [params, router]);

  return (

    <main
      className="
        flex min-h-screen
        items-center justify-center
        bg-[#F7FAF8]
        px-4
      "
    >

      <div
        className="
          w-full max-w-md
          rounded-3xl
          border border-[#DDEFE3]
          bg-white
          p-6 text-center
        "
      >

        <p
          className="
            text-[10px]
            font-black
            uppercase
            tracking-[0.24em]
            text-slate-400
          "
        >
          Verification
        </p>

        <h1
          className="
            mt-2
            text-3xl
            font-black
            tracking-[-0.06em]
            text-slate-900
          "
        >
          Email Verify
        </h1>

        <div
          className={`
            mt-5 rounded-2xl
            px-4 py-4
            text-sm font-medium

            ${
              success

                ? "bg-emerald-50 text-emerald-700"

                : "bg-red-50 text-red-600"
            }
          `}
        >

          {loading
            ? "Verifying..."
            : message}

        </div>

        {!loading && (

          <Link
            href="/login"
            className="
              mt-5 inline-flex
              h-11 items-center
              justify-center
              rounded-2xl
              bg-[#005F56]
              px-5
              text-sm font-bold
              text-white
            "
          >
            Back to Login
          </Link>

        )}

      </div>

    </main>
  );
}
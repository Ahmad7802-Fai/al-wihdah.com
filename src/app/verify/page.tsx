"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  Mail,
  RefreshCw,
} from "lucide-react";

import {
  resendVerificationRequest,
} from "@/services/auth-service";

export default function VerifyPage() {

  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | INIT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    const savedEmail =
      localStorage.getItem(
        "verification_email"
      );

    if (savedEmail) {

      setEmail(
        savedEmail
      );
    }

  }, []);

  /*
  |--------------------------------------------------------------------------
  | RESEND
  |--------------------------------------------------------------------------
  */

  async function handleResend() {

    try {

      if (!email) {

        alert(
          "Email tidak ditemukan"
        );

        return;
      }

      setLoading(true);

      const response =
        await resendVerificationRequest(
          email
        );

      alert(

        response?.message ||

        "Verification email sent"
      );

    } catch (error: any) {

      alert(

        error?.response?.data?.message ||

        "Failed resend verification"
      );

    } finally {

      setLoading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (

    <main
      className="
        flex min-h-screen
        items-center justify-center
        bg-[#F7FAF8]
        px-4 py-10
      "
    >

      <div
        className="
          w-full max-w-md
          overflow-hidden
          rounded-3xl
          border border-[#DDEFE3]
          bg-white
        "
      >

        {/* HERO */}
        <div
          className="
            bg-[#005F56]
            px-6 py-7
            text-white
          "
        >

          <Link
            href="/"
            className="
              text-xl
              font-black
              tracking-[-0.05em]
            "
          >
            Al Wihdah
          </Link>

          <p
            className="
              mt-5
              text-[10px]
              font-black
              uppercase
              tracking-[0.26em]
              text-white/50
            "
          >
            Email Verification
          </p>

          <h1
            className="
              mt-2
              text-4xl
              font-black
              leading-none
              tracking-[-0.06em]
            "
          >
            Check
            <br />
            Your Email
          </h1>

          <p
            className="
              mt-3
              max-w-[280px]
              text-sm
              leading-6
              text-white/70
            "
          >
            Kami telah mengirim link
            verifikasi email ke akun Anda.
          </p>

        </div>

        {/* CONTENT */}
        <div className="p-6">

          {/* ICON */}
          <div
            className="
              flex h-14 w-14
              items-center justify-center
              rounded-2xl
              bg-[#005F56]/10
            "
          >

            <Mail className="h-6 w-6 text-[#005F56]" />

          </div>

          {/* EMAIL */}
          <div
            className="
              mt-5
              rounded-2xl
              bg-slate-50
              px-4 py-3
            "
          >

            <p className="text-xs text-slate-400">
              Verification Email
            </p>

            <p
              className="
                mt-1
                break-all
                text-sm
                font-bold
                text-slate-900
              "
            >
              {email || "email@example.com"}
            </p>

          </div>

          {/* ACTION */}
          <div className="mt-5 space-y-3">

            <button
              onClick={handleResend}
              disabled={loading}
              className="
                flex h-11 w-full
                items-center justify-center
                gap-2
                rounded-2xl
                bg-[#005F56]
                px-4
                text-sm
                font-bold
                text-white
                transition
                hover:bg-[#014737]
                disabled:opacity-60
              "
            >

              <RefreshCw
                className={`
                  h-4 w-4

                  ${
                    loading
                      ? "animate-spin"
                      : ""
                  }
                `}
              />

              {
                loading

                  ? "Processing..."

                  : "Resend Verification"
              }

            </button>

            <Link
              href="/login"
              className="
                flex h-11 w-full
                items-center justify-center
                rounded-2xl
                border border-[#DDEFE3]
                text-sm
                font-bold
                text-slate-700
                transition
                hover:bg-slate-50
              "
            >
              Back To Login
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}
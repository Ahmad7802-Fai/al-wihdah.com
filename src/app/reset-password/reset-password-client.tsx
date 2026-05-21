"use client";

import Link from "next/link";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  useState,
} from "react";

import {
  resetPasswordRequest,
} from "@/services/auth-service";

export default function ResetPasswordClient() {

  const router =
    useRouter();

  const searchParams =
    useSearchParams();

  /*
  |--------------------------------------------------------------------------
  | QUERY
  |--------------------------------------------------------------------------
  */

  const token =
    searchParams.get("token") || "";

  const email =
    searchParams.get("email") || "";

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({

      password: "",

      password_confirmation: "",
    });

  /*
  |--------------------------------------------------------------------------
  | SUBMIT
  |--------------------------------------------------------------------------
  */

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      setLoading(true);

      const response =
        await resetPasswordRequest({

          token,

          email,

          password:
            form.password,

          password_confirmation:
            form.password_confirmation,
        });

      alert(
        response?.message ||
        "Password berhasil direset"
      );

      router.push("/login");

    } catch (error: any) {

      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Reset password gagal"
      );

    } finally {

      setLoading(false);
    }
  }

  return (

    <main
      className="
        flex min-h-screen
        items-center
        justify-center
        bg-[#F7FAF8]
        px-4
      "
    >

      <div
        className="
          w-full
          max-w-[460px]
          rounded-[32px]
          border border-[#DDEFE3]
          bg-white
          p-6
          shadow-[0_20px_50px_rgba(15,23,42,0.06)]
          sm:p-8
        "
      >

        {/* LOGO */}
        <Link
          href="/"
          className="
            text-[28px]
            font-black
            tracking-[-0.05em]
            text-[#005F56]
          "
        >
          Al Wihdah
        </Link>

        {/* HEADER */}
        <div className="mt-6">

          <p
            className="
              text-[10px]
              font-black
              uppercase
              tracking-[0.24em]
              text-[#35C979]
            "
          >
            Reset Password
          </p>

          <h1
            className="
              mt-3
              text-[42px]
              font-black
              leading-none
              tracking-[-0.06em]
              text-slate-900
            "
          >

            Create New
            <br />

            Password

          </h1>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4"
        >

          <div>

            <label
              className="
                mb-1.5
                block
                text-[12px]
                font-bold
                text-slate-700
              "
            >
              New Password
            </label>

            <input
              type="password"
              required
              value={form.password}
              onChange={(e) =>
                setForm({

                  ...form,

                  password:
                    e.target.value,
                })
              }
              className="
                h-[52px]
                w-full
                rounded-[16px]
                border border-slate-200
                px-4
                outline-none
                focus:border-[#005F56]
              "
            />

          </div>

          <div>

            <label
              className="
                mb-1.5
                block
                text-[12px]
                font-bold
                text-slate-700
              "
            >
              Confirm Password
            </label>

            <input
              type="password"
              required
              value={
                form.password_confirmation
              }
              onChange={(e) =>
                setForm({

                  ...form,

                  password_confirmation:
                    e.target.value,
                })
              }
              className="
                h-[52px]
                w-full
                rounded-[16px]
                border border-slate-200
                px-4
                outline-none
                focus:border-[#005F56]
              "
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              flex h-[54px]
              w-full
              items-center
              justify-center
              rounded-[16px]
              bg-[#005F56]
              text-sm
              font-black
              text-white
            "
          >

            {loading
              ? "Processing..."
              : "Reset Password"}

          </button>

        </form>

      </div>

    </main>
  );
}
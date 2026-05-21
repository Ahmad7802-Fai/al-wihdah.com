"use client";

import Link from "next/link";

import {
  useState,
} from "react";

import {
  forgotPasswordRequest,
} from "@/services/auth-service";

export default function ForgotPasswordPage() {

  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      setLoading(true);

      const response =
        await forgotPasswordRequest({
          email,
        });

      alert(
        response?.message ||
        "Link reset password berhasil dikirim"
      );

    } catch (error: any) {

      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Gagal mengirim reset password"
      );

    } finally {

      setLoading(false);
    }
  }

  return (

    <main
      className="
        grid min-h-screen
        lg:grid-cols-[0.9fr_0.8fr]
      "
    >

      {/* LEFT */}
      <section
        className="
          relative hidden
          overflow-hidden
          bg-[#005F56]
          lg:flex
        "
      >

        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_35%)]
          "
        />

        <div
          className="
            relative flex
            h-full w-full
            flex-col
            justify-between
            px-10 py-9
          "
        >

          {/* LOGO */}
          <Link
            href="/"
            className="
              text-[30px]
              font-black
              tracking-[-0.05em]
              text-white
            "
          >
            Al Wihdah
          </Link>

          {/* CONTENT */}
          <div className="max-w-[420px]">

            <p
              className="
                mb-3
                text-[10px]
                uppercase
                tracking-[0.4em]
                text-white/50
              "
            >
              PASSWORD RECOVERY
            </p>

            <h1
              className="
                text-[54px]
                font-black
                leading-[0.92]
                tracking-[-0.07em]
                text-white
              "
            >

              Reset
              <br />

              Your
              <br />

              Password

            </h1>

            <p
              className="
                mt-4
                text-[14px]
                leading-7
                text-white/70
              "
            >

              Masukkan email akun anda
              untuk menerima link reset
              password secara aman.

            </p>

          </div>

          {/* FOOTER */}
          <p
            className="
              text-[11px]
              text-white/40
            "
          >
            © 2026 Al Wihdah Group
          </p>

        </div>

      </section>

      {/* RIGHT */}
      <section
        className="
          flex items-center
          justify-center
          bg-[#f8fafc]
          px-10 py-8
        "
      >

        <div
          className="
            w-full
            max-w-[420px]
          "
        >

          {/* MOBILE LOGO */}
          <Link
            href="/"
            className="
              text-[28px]
              font-black
              text-[#005F56]
              lg:hidden
            "
          >
            Al Wihdah
          </Link>

          {/* HEADER */}
          <div className="mb-7">

            <h2
              className="
                text-[48px]
                font-black
                leading-none
                tracking-[-0.06em]
                text-slate-900
              "
            >
              Forgot Password
            </h2>

            <p
              className="
                mt-2
                text-[14px]
                leading-6
                text-slate-500
              "
            >

              Kami akan mengirim link
              reset password ke email anda.

            </p>

          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <div>

              <label
                className="
                  mb-1.5 block
                  text-[12px]
                  font-bold
                  text-slate-700
                "
              >
                Email
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                placeholder="youremail@gmail.com"
                className="
                  h-[52px]
                  w-full
                  rounded-[16px]
                  border border-slate-200
                  bg-white
                  px-4
                  text-[14px]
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
                text-[14px]
                font-black
                text-white
              "
            >

              {loading
                ? "Processing..."
                : "Send Reset Link"}

            </button>

          </form>

          {/* FOOTER */}
          <div
            className="
              mt-5
              border-t border-slate-200
              pt-4
              text-center
            "
          >

            <p
              className="
                text-[12px]
                text-slate-500
              "
            >
              Sudah ingat password?
            </p>

            <Link
              href="/login"
              className="
                mt-1
                inline-block
                text-[14px]
                font-black
                text-[#005F56]
              "
            >
              Login Sekarang
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
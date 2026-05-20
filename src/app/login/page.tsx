"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { useState } from "react";

import { loginRequest } from "@/services/auth-service";

import { useAuthStore } from "@/stores/auth-store";

export default function LoginPage() {

  const router = useRouter();

  const setAuth = useAuthStore(
    (state) => state.setAuth
  );

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  async function handleLogin(
  e: React.FormEvent
) {

  e.preventDefault();

  try {

    setLoading(true);

    /*
    |--------------------------------------------------------------------------
    | LOGIN REQUEST
    |--------------------------------------------------------------------------
    */

    const response =
      await loginRequest({
        email: form.email,
        password: form.password,
      });

    console.log(
      "LOGIN RESPONSE:",
      response
    );

    /*
    |--------------------------------------------------------------------------
    | RESPONSE
    |--------------------------------------------------------------------------
    */

    const user =
      response.data.user;

    const token =
      response.data.token;

    /*
    |--------------------------------------------------------------------------
    | VALIDATE
    |--------------------------------------------------------------------------
    */

    if (!token) {

      alert(
        "Token tidak ditemukan"
      );

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | SAVE AUTH
    |--------------------------------------------------------------------------
    */

    setAuth(
      user,
      token
    );

    /*
    |--------------------------------------------------------------------------
    | FORCE SAVE LOCALSTORAGE
    |--------------------------------------------------------------------------
    */

    localStorage.setItem(
      "alwihdah-auth",
      JSON.stringify({
        state: {
          user,
          token,
        },
      })
    );

    /*
    |--------------------------------------------------------------------------
    | REDIRECT
    |--------------------------------------------------------------------------
    */

    setTimeout(() => {

      const redirect =
        localStorage.getItem(
          "login_redirect"
        );

      if (redirect) {

        localStorage.removeItem(
          "login_redirect"
        );

        window.location.href =
          redirect;

      } else {

        window.location.href =
          "/";
      }

    }, 300);

  } catch (error: any) {

    console.log(error);

    alert(
      error?.response?.data?.message ||
      "Login gagal"
    );

  } finally {

    setLoading(false);
  }
}

  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_520px]">

      {/* LEFT */}
      <section className="relative hidden overflow-hidden bg-[#005F56] lg:flex">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_40%)]" />

        <div className="relative flex h-full w-full flex-col justify-between px-10 py-10">

          {/* LOGO */}
          <Link
            href="/"
            className="text-[28px] font-black tracking-[-0.06em] text-white"
          >
            Al Wihdah Jaya Sentosa
          </Link>

          {/* CONTENT */}
          <div className="max-w-[420px]">

            <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-[#9FE3BF]">
              INTERNATIONAL RECRUITMENT
            </p>

            <h1 className="text-[72px] font-black leading-[0.88] tracking-[-0.08em] text-white">

              Continue
              <br />
              Your Career
              <br />
              Journey

            </h1>

            <p className="mt-5 max-w-[360px] text-[15px] leading-7 text-white/70">

              Login kandidat untuk akses dashboard,
              lamaran kerja, aktivitas recruitment,
              dan dokumen pekerjaan luar negeri.

            </p>

            {/* STATS */}
            <div className="mt-8 flex gap-3">

              <div className="rounded-[24px] border border-white/10 bg-white/10 px-5 py-4 backdrop-blur">

                <p className="text-[10px] text-white/50">
                  Candidate
                </p>

                <h3 className="mt-1 text-[30px] font-black text-white">
                  12K+
                </h3>

              </div>

              <div className="rounded-[24px] border border-white/10 bg-white/10 px-5 py-4 backdrop-blur">

                <p className="text-[10px] text-white/50">
                  Jobs
                </p>

                <h3 className="mt-1 text-[30px] font-black text-white">
                  250+
                </h3>

              </div>

              <div className="rounded-[24px] border border-white/10 bg-white/10 px-5 py-4 backdrop-blur">

                <p className="text-[10px] text-white/50">
                  Countries
                </p>

                <h3 className="mt-1 text-[30px] font-black text-white">
                  25+
                </h3>

              </div>

            </div>

          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between text-[11px] text-white/40">

            <p>
              © 2026 Al Wihdah
            </p>

            <div className="flex gap-5">

              <span>
                Privacy
              </span>

              <span>
                Terms
              </span>

              <span>
                Support
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* RIGHT */}
      <section className="flex items-center justify-center bg-[#F7FBF8] px-6 py-10">

        <div className="w-full max-w-[380px]">

          {/* MOBILE LOGO */}
          <Link
            href="/"
            className="mb-10 block text-center text-[28px] font-black tracking-[-0.06em] text-[#005F56] lg:hidden"
          >
            Al Wihdah
          </Link>

          {/* HEADER */}
          <div>

            <h2 className="text-[54px] font-black leading-none tracking-[-0.07em] text-[#0F172A]">
              Login
            </h2>

            <p className="mt-3 text-[14px] leading-6 text-[#64748B]">
              Masuk ke akun kandidat untuk melanjutkan proses recruitment.
            </p>

          </div>

          {/* FORM */}
          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-5"
          >

            {/* EMAIL */}
            <div>

              <label className="mb-2 block text-[11px] font-black uppercase tracking-[0.12em] text-[#0F172A]">
                Email
              </label>

              <input
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                placeholder="youremail@gmail.com"
                className="h-[56px] w-full rounded-[18px] border border-[#DDEFE3] bg-white px-5 text-[14px] font-medium text-[#0F172A] outline-none transition focus:border-[#0B8F55]"
              />

            </div>

            {/* PASSWORD */}
            <div>

              <div className="mb-2 flex items-center justify-between">

                <label className="text-[11px] font-black uppercase tracking-[0.12em] text-[#0F172A]">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-[11px] font-black text-[#005F56]"
                >
                  Forgot?
                </Link>

              </div>

              <input
                type="password"
                required
                autoComplete="current-password"
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
                placeholder="********"
                className="h-[56px] w-full rounded-[18px] border border-[#DDEFE3] bg-white px-5 text-[14px] font-medium text-[#0F172A] outline-none transition focus:border-[#0B8F55]"
              />

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-[56px] w-full items-center justify-center rounded-full bg-[#005F56] text-[14px] font-black text-white transition hover:bg-[#014737]"
            >
              {loading
                ? "Loading..."
                : "Login"}
            </button>

          </form>

          {/* FOOTER */}
          <div className="mt-8 border-t border-[#E2E8F0] pt-6 text-center">

            <p className="text-[12px] text-[#64748B]">
              Belum punya akun?
            </p>

            <Link
              href="/register"
              className="mt-2 inline-block text-[14px] font-black text-[#005F56]"
            >
              Register Candidate
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
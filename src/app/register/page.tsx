"use client";

import Link from "next/link";

import {
  useRouter,
} from "next/navigation";

import {
  useState,
} from "react";

import {
  ArrowRight,
  Lock,
  Mail,
  User,
} from "lucide-react";

import {
  registerRequest,
} from "@/services/auth-service";

export default function RegisterPage() {

  const router =
    useRouter();

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({

      name: "",

      email: "",

      password: "",

      password_confirmation: "",
    });

  /*
  |--------------------------------------------------------------------------
  | REGISTER
  |--------------------------------------------------------------------------
  */

  async function handleRegister(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      setLoading(true);

      const response =
        await registerRequest(form);

      localStorage.setItem(
        "verification_email",
        form.email
      );

      alert(

        response?.message ||

        "Register berhasil"
      );

      router.push("/verify");

    } catch (error: any) {

      console.log(error);

      alert(

        error?.response?.data?.message ||

        "Register gagal"
      );

    } finally {

      setLoading(false);
    }
  }

  return (

    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#F5F7F6]
      "
    >

      {/* BG */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_top_left,rgba(0,95,86,0.08),transparent_30%)]
        "
      />

      <div
        className="
          absolute
          left-[-120px]
          top-[-120px]

          h-[320px]
          w-[320px]

          rounded-full

          bg-[#005F56]/5

          blur-3xl
        "
      />

      {/* CONTAINER */}
      <div
        className="
          relative
          mx-auto
          flex
          min-h-screen
          max-w-7xl
          items-center
          justify-center
          px-4
          py-8
          lg:px-8
        "
      >

        <div
          className="
            grid
            w-full
            overflow-hidden

            rounded-[40px]

            border border-white/70

            bg-white/70

            shadow-[0_30px_80px_rgba(15,23,42,0.08)]

            backdrop-blur-2xl

            lg:grid-cols-[1fr_500px]
          "
        >

          {/* LEFT */}
          <section
            className="
              relative hidden
              overflow-hidden
              bg-[#005F56]
              p-10
              text-white
              lg:flex
              lg:flex-col
              lg:justify-between
            "
          >

            {/* glow */}
            <div
              className="
                absolute
                -left-16
                top-10

                h-[240px]
                w-[240px]

                rounded-full

                bg-white/10

                blur-3xl
              "
            />

            {/* logo */}
            <Link
              href="/"
              className="
                relative
                text-[30px]
                font-black
                tracking-[-0.06em]
              "
            >
              Al Wihdah
            </Link>

            {/* content */}
            <div className="relative max-w-[430px]">

              <div className="space-y-1">

                <p
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.32em]
                    text-[#9FE3BF]
                  "
                >
                  PT AL WIHDAH JAYA SENTOSA
                </p>

                <p
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.32em]
                    text-white/50
                  "
                >
                  INTERNATIONAL RECRUITMENT
                </p>

              </div>

              <h1
                className="
                  mt-5

                  text-[72px]
                  font-black

                  leading-[0.88]

                  tracking-[-0.09em]
                "
              >

                Start
                <br />

                Your Global
                <br />

                Career

              </h1>

              <p
                className="
                  mt-5

                  max-w-[360px]

                  text-[15px]
                  leading-7

                  text-white/70
                "
              >

                Buat akun kandidat untuk
                melamar pekerjaan luar negeri
                dengan sistem recruitment
                modern dan terpercaya.

              </p>

              {/* stats */}
              <div className="mt-8 flex gap-3">

                <Stat
                  label="Candidates"
                  value="12K+"
                />

                <Stat
                  label="Jobs"
                  value="250+"
                />

                <Stat
                  label="Countries"
                  value="25+"
                />

              </div>

            </div>

            {/* footer */}
            <div
              className="
                relative
                flex
                items-center
                justify-between

                text-[11px]

                text-white/40
              "
            >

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

              </div>

            </div>

          </section>

          {/* RIGHT */}
          <section
            className="
              flex
              items-center
              justify-center

              px-5
              py-10

              sm:px-8

              lg:px-10
            "
          >

            <div className="w-full max-w-[380px]">

              {/* MOBILE LOGO */}
              <Link
                href="/"
                className="
                  mb-10
                  block

                  text-center

                  text-[30px]
                  font-black

                  tracking-[-0.06em]

                  text-[#005F56]

                  lg:hidden
                "
              >
                Al Wihdah
              </Link>

              {/* HEADER */}
              <div>

                <p
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.28em]
                    text-[#35C979]
                  "
                >
                  Candidate Register
                </p>

                <h2
                  className="
                    mt-3

                    text-[52px]
                    font-black

                    leading-[0.92]

                    tracking-[-0.08em]

                    text-slate-900
                  "
                >

                  Create
                  <br />

                  Account

                </h2>

                <p
                  className="
                    mt-4

                    text-[14px]
                    leading-7

                    text-slate-500
                  "
                >

                  Buat akun kandidat untuk
                  mulai proses recruitment
                  internasional anda.

                </p>

              </div>

              {/* FORM */}
              <form
                onSubmit={handleRegister}
                className="mt-8 space-y-4"
              >

                {/* FULLNAME */}
                <div>

                  <label
                    className="
                      mb-2
                      block

                      text-[11px]
                      font-black

                      uppercase

                      tracking-[0.14em]

                      text-slate-700
                    "
                  >
                    Full Name
                  </label>

                  <div
                    className="
                      flex
                      h-[56px]
                      items-center
                      gap-3

                      rounded-[20px]

                      border border-[#DDEFE3]

                      bg-white

                      px-4

                      transition

                      focus-within:border-[#005F56]
                    "
                  >

                    <User
                      className="
                        h-4 w-4
                        text-slate-400
                      "
                    />

                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({

                          ...form,

                          name:
                            e.target.value,
                        })
                      }
                      placeholder="Ahmad Faizi"
                      className="
                        h-full
                        w-full

                        bg-transparent

                        text-[14px]

                        outline-none

                        placeholder:text-slate-400
                      "
                    />

                  </div>

                </div>

                {/* EMAIL */}
                <div>

                  <label
                    className="
                      mb-2
                      block

                      text-[11px]
                      font-black

                      uppercase

                      tracking-[0.14em]

                      text-slate-700
                    "
                  >
                    Email
                  </label>

                  <div
                    className="
                      flex
                      h-[56px]
                      items-center
                      gap-3

                      rounded-[20px]

                      border border-[#DDEFE3]

                      bg-white

                      px-4

                      transition

                      focus-within:border-[#005F56]
                    "
                  >

                    <Mail
                      className="
                        h-4 w-4
                        text-slate-400
                      "
                    />

                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({

                          ...form,

                          email:
                            e.target.value,
                        })
                      }
                      placeholder="youremail@gmail.com"
                      className="
                        h-full
                        w-full

                        bg-transparent

                        text-[14px]

                        outline-none

                        placeholder:text-slate-400
                      "
                    />

                  </div>

                </div>

                {/* PASSWORD */}
                <div>

                  <label
                    className="
                      mb-2
                      block

                      text-[11px]
                      font-black

                      uppercase

                      tracking-[0.14em]

                      text-slate-700
                    "
                  >
                    Password
                  </label>

                  <div
                    className="
                      flex
                      h-[56px]
                      items-center
                      gap-3

                      rounded-[20px]

                      border border-[#DDEFE3]

                      bg-white

                      px-4

                      transition

                      focus-within:border-[#005F56]
                    "
                  >

                    <Lock
                      className="
                        h-4 w-4
                        text-slate-400
                      "
                    />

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
                      placeholder="********"
                      className="
                        h-full
                        w-full

                        bg-transparent

                        text-[14px]

                        outline-none

                        placeholder:text-slate-400
                      "
                    />

                  </div>

                </div>

                {/* CONFIRM */}
                <div>

                  <label
                    className="
                      mb-2
                      block

                      text-[11px]
                      font-black

                      uppercase

                      tracking-[0.14em]

                      text-slate-700
                    "
                  >
                    Confirm Password
                  </label>

                  <div
                    className="
                      flex
                      h-[56px]
                      items-center
                      gap-3

                      rounded-[20px]

                      border border-[#DDEFE3]

                      bg-white

                      px-4

                      transition

                      focus-within:border-[#005F56]
                    "
                  >

                    <Lock
                      className="
                        h-4 w-4
                        text-slate-400
                      "
                    />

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
                      placeholder="********"
                      className="
                        h-full
                        w-full

                        bg-transparent

                        text-[14px]

                        outline-none

                        placeholder:text-slate-400
                      "
                    />

                  </div>

                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    group

                    flex
                    h-[58px]
                    w-full

                    items-center
                    justify-center
                    gap-2

                    rounded-full

                    bg-[#005F56]

                    text-[14px]
                    font-black

                    text-white

                    transition

                    hover:bg-[#014737]
                  "
                >

                  {loading
                    ? "Processing..."
                    : "Create Account"}

                  {!loading && (

                    <ArrowRight
                      className="
                        h-4 w-4
                        transition
                        group-hover:translate-x-1
                      "
                    />

                  )}

                </button>

              </form>

              {/* FOOTER */}
              <div
                className="
                  mt-8

                  border-t border-[#E7EFEA]

                  pt-5

                  text-center
                "
              >

                <p
                  className="
                    text-[12px]
                    text-slate-500
                  "
                >
                  Sudah punya akun?
                </p>

                <Link
                  href="/login"
                  className="
                    mt-2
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

        </div>

      </div>

    </main>
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {

  return (

    <div
      className="
        rounded-[24px]

        border border-white/10

        bg-white/10

        px-5 py-4

        backdrop-blur-xl
      "
    >

      <p
        className="
          text-[10px]
          text-white/50
        "
      >
        {label}
      </p>

      <h3
        className="
          mt-1

          text-[28px]
          font-black

          tracking-[-0.05em]
        "
      >
        {value}
      </h3>

    </div>
  );
}
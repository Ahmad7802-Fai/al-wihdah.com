"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { registerRequest } from "@/services/auth-service";

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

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
    <main className="grid min-h-screen lg:grid-cols-[0.9fr_0.8fr]">
  {/* LEFT */}
  <section className="relative hidden overflow-hidden bg-[#005F56] lg:flex">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_35%)]" />

    <div className="relative flex h-full w-full flex-col justify-between px-10 py-9">
      {/* top */}
      <div>
        <Link
          href="/"
          className="text-[30px] font-black tracking-[-0.05em] text-white"
        >
          Al Wihdah
        </Link>
      </div>

      {/* center */}
      <div className="max-w-[420px]">
        <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-white/50">
          INTERNATIONAL RECRUITMENT
        </p>

        <h1 className="text-[54px] font-black leading-[0.92] tracking-[-0.07em] text-white">
          Start Your
          <br />
          Career
          <br />
          Abroad
        </h1>

        <p className="mt-4 text-[14px] leading-7 text-white/70">
          Platform resmi rekrutmen tenaga
          kerja luar negeri dengan sistem
          digital modern dan transparan.
        </p>

        <div className="mt-7 flex gap-2.5">
          <div className="rounded-[18px] border border-white/10 bg-white/10 px-4 py-3">
            <p className="text-[10px] text-white/50">
              Candidate
            </p>

            <h3 className="mt-1 text-[28px] font-black text-white">
              12K+
            </h3>
          </div>

          <div className="rounded-[18px] border border-white/10 bg-white/10 px-4 py-3">
            <p className="text-[10px] text-white/50">
              Jobs
            </p>

            <h3 className="mt-1 text-[28px] font-black text-white">
              250+
            </h3>
          </div>

          <div className="rounded-[18px] border border-white/10 bg-white/10 px-4 py-3">
            <p className="text-[10px] text-white/50">
              Countries
            </p>

            <h3 className="mt-1 text-[28px] font-black text-white">
              25+
            </h3>
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] text-white/40">
          © 2026 Al Wihdah Group
        </p>

        <div className="flex gap-4 text-[11px] text-white/40">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Support</span>
        </div>
      </div>
    </div>
  </section>

  {/* RIGHT */}
  <section className="flex items-center justify-center bg-[#f8fafc] px-10 py-8">
    <div className="w-full max-w-[420px]">
      {/* mobile */}
      <Link
        href="/"
        className="text-[28px] font-black text-[#005F56] lg:hidden"
      >
        Al Wihdah
      </Link>

      {/* heading */}
      <div className="mb-7">
        <h2 className="text-[48px] font-black leading-none tracking-[-0.06em] text-slate-900">
          Register
        </h2>

        <p className="mt-2 text-[14px] leading-6 text-slate-500">
          Buat akun kandidat untuk mulai
          melamar pekerjaan luar negeri.
        </p>
      </div>

      {/* form */}
      <form
        onSubmit={handleRegister}
        className="space-y-3"
      >
        <div>
          <label className="mb-1.5 block text-[12px] font-bold text-slate-700">
            Full Name
          </label>

          <input
            type="text"
            required
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            placeholder="Ahmad Faizi"
            className="h-[50px] w-full rounded-[16px] border border-slate-200 bg-white px-4 text-[14px] outline-none focus:border-[#005F56]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-bold text-slate-700">
            Email
          </label>

          <input
            type="email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            placeholder="youremail@gmail.com"
            className="h-[50px] w-full rounded-[16px] border border-slate-200 bg-white px-4 text-[14px] outline-none focus:border-[#005F56]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-bold text-slate-700">
            Password
          </label>

          <input
            type="password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            placeholder="********"
            className="h-[50px] w-full rounded-[16px] border border-slate-200 bg-white px-4 text-[14px] outline-none focus:border-[#005F56]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-bold text-slate-700">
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
            placeholder="********"
            className="h-[50px] w-full rounded-[16px] border border-slate-200 bg-white px-4 text-[14px] outline-none focus:border-[#005F56]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-1 flex h-[52px] w-full items-center justify-center rounded-[16px] bg-[#005F56] text-[14px] font-black text-white"
        >
          {loading
            ? "Processing..."
            : "Create Account"}
        </button>
      </form>

      {/* footer */}
      <div className="mt-5 border-t border-slate-200 pt-4 text-center">
        <p className="text-[12px] text-slate-500">
          Sudah punya akun?
        </p>

        <Link
          href="/login"
          className="mt-1 inline-block text-[14px] font-black text-[#005F56]"
        >
          Login Sekarang
        </Link>
      </div>
    </div>
  </section>
</main>
  );
}



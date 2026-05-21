"use client";

import Link from "next/link";

import {
  Briefcase,
  FileText,
  User,
} from "lucide-react";

import {
  useAuthGuard,
} from "@/hooks/use-auth-guard";

const MENUS = [

  {
    href: "/dashboard/profile",
    title: "Profile",
    desc: "Lengkapi data kandidat",
    icon: User,
  },

  {
    href: "/dashboard/documents",
    title: "Documents",
    desc: "Upload dokumen",
    icon: FileText,
  },

  {
    href: "/dashboard/applications",
    title: "Applications",
    desc: "Pantau lamaran kerja",
    icon: Briefcase,
  },
];

export default function DashboardPage() {

  /*
  |--------------------------------------------------------------------------
  | AUTH GUARD
  |--------------------------------------------------------------------------
  */

  const {
    hydrated,
    user,
  } = useAuthGuard();

  /*
  |--------------------------------------------------------------------------
  | WAIT HYDRATION
  |--------------------------------------------------------------------------
  */

  if (!hydrated) {
    return null;
  }

  return (

    <section className="space-y-4">

      {/* HERO */}
      <div
        className="
          rounded-3xl
          bg-[#005F56]
          p-5
          text-white
          sm:p-7
        "
      >

        <p
          className="
            text-[9px]
            font-black
            uppercase
            tracking-[0.24em]
            text-[#9FE3BF]
          "
        >
          Candidate Dashboard
        </p>

        <h1
          className="
            mt-2
            text-3xl
            font-black
            leading-none
            tracking-[-0.06em]
            sm:text-5xl
          "
        >

          Welcome Back,
          {" "}
          {user?.name || "Candidate"}

        </h1>

        <p
          className="
            mt-3
            max-w-md
            text-sm
            leading-6
            text-white/70
          "
        >
          Kelola profile, dokumen,
          dan proses recruitment
          pekerjaan luar negeri.
        </p>

      </div>

      {/* MENU */}
      <div
        className="
          grid gap-3
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >

        {MENUS.map((item) => {

          const Icon =
            item.icon;

          return (

            <Link
              key={item.href}
              href={item.href}
              className="
                group

                rounded-3xl

                border border-[#DDEFE3]

                bg-white

                p-5

                transition

                hover:-translate-y-1
                hover:border-[#CBE8D8]
                hover:shadow-[0_20px_40px_rgba(15,23,42,0.05)]
              "
            >

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#ECF8F1]
                  transition
                  group-hover:bg-[#005F56]
                "
              >

                <Icon
                  className="
                    h-5
                    w-5
                    text-[#005F56]
                    transition
                    group-hover:text-white
                  "
                />

              </div>

              <h3
                className="
                  mt-4
                  text-xl
                  font-black
                  tracking-[-0.04em]
                  text-slate-900
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-slate-500
                "
              >
                {item.desc}
              </p>

            </Link>
          );
        })}

      </div>

    </section>
  );
}
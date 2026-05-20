// components/dashboard/dashboard-topbar.tsx

"use client";

import { useAuth } from "@/hooks/use-auth";

export default function DashboardTopbar() {

  const {
    user,
  } = useAuth();

  return (
    <header
      className="
        sticky
        top-0
        z-30
        border-b border-[#DDEFE3]
        bg-white/90
        backdrop-blur
      "
    >

      <div
        className="
          flex
          h-16
          items-center
          justify-between
          px-4
          sm:px-5
          lg:px-7
        "
      >

        <div>

          <p
            className="
              text-[9px]
              font-black
              uppercase
              tracking-[0.24em]
              text-slate-400
            "
          >
            Dashboard
          </p>

          {/* <h1
            className="
              mt-1
              text-2xl
              font-black
              tracking-[-0.05em]
              text-slate-900
            "
          >
            Welcome Back
          </h1> */}

        </div>

        <div className="flex items-center gap-3">

          <div className="hidden text-right lg:block">

            <p className="text-sm font-black text-slate-900">
              {user?.name}
            </p>

            <p className="text-xs text-slate-500">
              Candidate
            </p>

          </div>

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-[#005F56]
              text-sm
              font-black
              text-white
            "
          >
            {user?.name?.charAt(0)}
          </div>

        </div>

      </div>

    </header>
  );
}
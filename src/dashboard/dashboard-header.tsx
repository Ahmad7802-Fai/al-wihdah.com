"use client";

import { useAuth } from "@/hooks/use-auth";

export default function DashboardHeader() {

  const { user } =
    useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-[#DDEFE3] bg-white/90 backdrop-blur">

      <div className="flex h-[74px] items-center justify-between px-5 lg:px-8">

        <div>

          <p className="text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">
            Dashboard
          </p>

          <h1 className="mt-1 text-[32px] font-black tracking-[-0.06em] text-[#0F172A]">
            Welcome Back
          </h1>

        </div>

        <div className="flex items-center gap-3">

          <div className="hidden text-right lg:block">

            <p className="text-[14px] font-black text-[#0F172A]">
              {user?.name}
            </p>

            <p className="text-[12px] text-[#64748B]">
              Candidate
            </p>

          </div>

          <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#005F56] text-[15px] font-black text-white">
            {user?.name?.charAt(0)}
          </div>

        </div>

      </div>

    </header>
  );
}
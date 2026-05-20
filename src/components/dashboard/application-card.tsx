// components/dashboard/application-card.tsx

"use client";

import { Application } from "@/types/application";

type Props = {
  item: Application;
};

const STATUS: Record<string, string> = {

  applied:
    "bg-amber-100 text-amber-700",

  screening:
    "bg-sky-100 text-sky-700",

  interview:
    "bg-violet-100 text-violet-700",

  medical:
    "bg-cyan-100 text-cyan-700",

  visa:
    "bg-indigo-100 text-indigo-700",

  deployed:
    "bg-emerald-100 text-emerald-700",

  approved:
    "bg-emerald-100 text-emerald-700",

  rejected:
    "bg-red-100 text-red-700",
};

export default function ApplicationCard({
  item,
}: Props) {

  return (
    <div
      className="
        rounded-3xl
        border border-[#DDEFE3]
        bg-white
        p-5
      "
    >

      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0">

          <p
            className="
              text-[9px]
              font-black
              uppercase
              tracking-[0.24em]
              text-slate-400
            "
          >
            Application
          </p>

          <h3
            className="
              mt-1
              truncate
              text-xl
              font-black
              tracking-[-0.05em]
              text-slate-900
            "
          >
            {item.job?.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {item.job?.country?.name}
          </p>

        </div>

        <div
          className={`
            rounded-full
            px-3
            py-1
            text-[10px]
            font-black
            uppercase
            tracking-[0.08em]

            ${STATUS[item.status]}
          `}
        >
          {item.status}
        </div>

      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">

        <p className="text-[11px] text-slate-400">
          Applied at
        </p>

        <p className="mt-1 text-sm font-bold text-slate-900">
          {new Date(
            item.created_at
          ).toLocaleDateString()}
        </p>

      </div>

    </div>
  );
}
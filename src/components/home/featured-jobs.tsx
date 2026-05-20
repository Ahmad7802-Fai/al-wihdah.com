// components/home/featured-jobs.tsx

"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowRight,
  Briefcase,
  Lock,
  MapPin,
} from "lucide-react";

import {
  getJobs,
} from "@/services/job-service";

import { useAuth } from "@/hooks/use-auth";

/* =========================================================
   TYPES
========================================================= */

type Job = {
  id: number;

  title: string;

  company_name: string;

  city?: string;

  placement_area?: string;

  location?: string;

  job_type?: string;

  currency?: string;

  salary_from?: number;

  salary_to?: number;

  salary_range?: {
    from?: number;
    to?: number;
  };

  is_featured?: boolean;
};

/* =========================================================
   COMPONENT
========================================================= */

export default function FeaturedJobs() {

  const {
    token,
  } = useAuth();

  const [jobs, setJobs] =
    useState<Job[]>([]);

  const [loading, setLoading] =
    useState(true);

  /*
  |--------------------------------------------------------------------------
  | FETCH
  |--------------------------------------------------------------------------
  */

  async function fetchJobs() {

    try {

      const response =
        await getJobs();

      const items =
        response?.data?.data ||
        response?.data ||
        [];

      setJobs(items);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | INIT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    fetchJobs();

  }, []);

  /*
  |--------------------------------------------------------------------------
  | APPLY
  |--------------------------------------------------------------------------
  */

  function handleApply(
    jobId: number
  ) {

    /*
    |--------------------------------------------------------------------------
    | NOT LOGIN
    |--------------------------------------------------------------------------
    */

    if (!token) {

      window.location.href =
        `/login?redirect=/jobs/${jobId}/apply`;

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | LOGIN
    |--------------------------------------------------------------------------
    */

    window.location.href =
      `/jobs/${jobId}/apply`;
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (

    <section
      className="
        border-t border-[#E7EFEA]
        bg-[#F7FAF8]
        py-12
        lg:py-16
      "
    >

      <div
        className="
          mx-auto
          max-w-7xl
          px-4
          lg:px-8
        "
      >

        {/* HEADER */}
        <div
          className="
            mb-6
            flex items-end
            justify-between
            gap-4
          "
        >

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
              Featured Jobs
            </p>

            <h2
              className="
                mt-2
                text-[36px]
                font-black
                leading-none
                tracking-[-0.07em]
                text-slate-900

                lg:text-[52px]
              "
            >
              Latest Jobs
            </h2>

          </div>

          <Link
            href="/jobs"
            className="
              hidden
              items-center gap-2
              text-sm
              font-bold
              text-[#005F56]
              lg:flex
            "
          >

            View All

            <ArrowRight className="h-4 w-4" />

          </Link>

        </div>

        {/* LOADING */}
        {loading && (

          <div
            className="
              grid gap-4
              lg:grid-cols-3
            "
          >

            {[1, 2, 3].map((item) => (

              <div
                key={item}
                className="
                  h-[280px]
                  animate-pulse
                  rounded-[32px]
                  bg-white
                "
              />

            ))}

          </div>

        )}

        {/* EMPTY */}
        {!loading && !jobs.length && (

          <div
            className="
              rounded-[32px]
              border border-[#DDEFE3]
              bg-white
              p-10
              text-center
            "
          >

            <p className="text-sm text-slate-500">
              Belum ada lowongan tersedia
            </p>

          </div>

        )}

        {/* LIST */}
        {!loading && !!jobs.length && (

          <div
            className="
              grid gap-4
              lg:grid-cols-3
            "
          >

            {jobs.map((job) => {

              /*
              |--------------------------------------------------------------------------
              | SALARY
              |--------------------------------------------------------------------------
              */

              const salaryFrom =
                Number(
                  job.salary_from ??
                  job.salary_range?.from ??
                  0
                );

              const salaryTo =
                Number(
                  job.salary_to ??
                  job.salary_range?.to ??
                  0
                );

              const salaryText =
                salaryTo > 0

                  ? `${salaryFrom.toLocaleString()} - ${salaryTo.toLocaleString()}`

                  : salaryFrom.toLocaleString();

              /*
              |--------------------------------------------------------------------------
              | LOCATION
              |--------------------------------------------------------------------------
              */

              const location =
                job.city ||
                job.placement_area ||
                job.location ||
                "Overseas";

              return (

                <div
                  key={job.id}
                  className="
                    group
                    relative overflow-hidden
                    rounded-[34px]
                    border border-white/70
                    bg-white/80
                    p-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.05)]
                    backdrop-blur-xl
                    transition
                    hover:-translate-y-1
                  "
                >

                  {/* GLOW */}
                  <div
                    className="
                      absolute -right-10 -top-10
                      h-40 w-40
                      rounded-full
                      bg-[#005F56]/5
                      blur-3xl
                    "
                  />

                  {/* TOP */}
                  <div
                    className="
                      relative
                      flex items-start
                      justify-between
                      gap-3
                    "
                  >

                    <div className="min-w-0">

                      <div
                        className="
                          inline-flex
                          items-center gap-1.5
                          rounded-full
                          bg-[#ECF8F1]
                          px-3 py-1
                          text-[10px]
                          font-bold
                          text-[#0B8F55]
                        "
                      >

                        <MapPin className="h-3 w-3" />

                        {location}

                      </div>

                      <h3
                        className="
                          mt-3
                          line-clamp-2
                          text-[26px]
                          font-black
                          leading-[0.95]
                          tracking-[-0.06em]
                          text-slate-900
                        "
                      >
                        {job.title}
                      </h3>

                      <p
                        className="
                          mt-2
                          text-sm
                          text-slate-500
                        "
                      >
                        {job.company_name}
                      </p>

                    </div>

                    <div
                      className="
                        flex h-12 w-12
                        items-center justify-center
                        rounded-2xl
                        bg-[#005F56]/8
                      "
                    >

                      <Briefcase className="h-5 w-5 text-[#005F56]" />

                    </div>

                  </div>

                  {/* DESC */}
                  <p
                    className="
                      relative
                      mt-5
                      text-[13px]
                      leading-7
                      text-slate-500
                    "
                  >

                    Lowongan resmi luar negeri
                    dengan sistem rekrutmen aman,
                    cepat, dan transparan.

                  </p>

                  {/* TAGS */}
                  <div
                    className="
                      relative
                      mt-5
                      flex flex-wrap
                      gap-2
                    "
                  >

                    <Tag label="Verified" />

                    <Tag label="Overseas" />

                    <Tag
                      label={
                        job.job_type ||
                        "Fulltime"
                      }
                    />

                  </div>

                  {/* FOOTER */}
                  <div
                    className="
                      relative
                      mt-6
                      flex items-end
                      justify-between
                      gap-4
                      border-t border-[#EEF4F0]
                      pt-5
                    "
                  >

                    {/* SALARY */}
                    <div>

                      <p
                        className="
                          text-[11px]
                          text-slate-400
                        "
                      >
                        Salary
                      </p>

                      <h4
                        className="
                          mt-1
                          text-[18px]
                          font-black
                          tracking-[-0.05em]
                          text-[#005F56]
                        "
                      >

                        {job.currency || "SAR"}{" "}

                        {salaryText}

                      </h4>

                    </div>

                    {/* ACTION */}
                    <div className="flex gap-2">

                      <Link
                        href={`/jobs/${job.id}`}
                        className="
                          flex h-10
                          items-center
                          rounded-2xl
                          border border-[#DDEFE3]
                          px-4
                          text-xs
                          font-bold
                          text-[#005F56]
                          transition
                          hover:bg-[#F7FAF8]
                        "
                      >
                        Detail
                      </Link>

                      <button
                        onClick={() =>
                          handleApply(job.id)
                        }
                        className="
                          flex h-10
                          items-center gap-2
                          rounded-2xl
                          bg-[#005F56]
                          px-4
                          text-xs
                          font-bold
                          text-white
                          transition
                          hover:bg-[#014737]
                        "
                      >

                        {!token && (
                          <Lock className="h-3 w-3" />
                        )}

                        Apply

                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        )}

        {/* MOBILE */}
        <div className="mt-6 lg:hidden">

          <Link
            href="/jobs"
            className="
              flex h-11
              items-center
              justify-center
              rounded-2xl
              border border-[#DDEFE3]
              bg-white
              text-sm
              font-bold
              text-[#005F56]
            "
          >
            View All Jobs
          </Link>

        </div>

      </div>

    </section>
  );
}

/* =========================================================
   TAG
========================================================= */

function Tag({
  label,
}: {
  label: string;
}) {

  return (

    <div
      className="
        rounded-full
        bg-[#F4FAF5]
        px-3 py-1
        text-[10px]
        font-bold
        capitalize
        text-[#005F56]
      "
    >
      {label}
    </div>
  );
}
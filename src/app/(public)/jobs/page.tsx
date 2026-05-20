"use client";

import {
  Briefcase,
  Search,
} from "lucide-react";

import JobGrid from "@/components/jobs/job-grid";

import {
  useJobs,
} from "@/hooks/use-jobs";

/* =========================================================
   COMPONENT
========================================================= */

export default function JobsPage() {

  const {
    jobs,
    loading,
  } = useJobs();

  return (

    <div className="bg-[#F7FAF8]">

      {/* HERO */}
      <section
        className="
          relative overflow-hidden

          border-b border-white/10

          bg-[#005F56]
        "
      >

        {/* BG */}
        <div
          className="
            absolute inset-0

            bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_35%)]
          "
        />

        <div
          className="
            absolute
            -right-20 top-0

            h-[320px] w-[320px]

            rounded-full

            bg-white/5

            blur-3xl
          "
        />

        {/* CONTAINER */}
        <div
          className="
            relative

            mx-auto
            max-w-7xl

            px-4
            pb-14
            pt-24

            lg:px-8
            lg:pb-20
            lg:pt-32
          "
        >

          <div className="max-w-4xl">

            {/* BADGE */}
            <div
              className="
                inline-flex
                items-center
                gap-2

                rounded-full

                border border-white/10

                bg-white/5

                px-3 py-2

                backdrop-blur-xl
              "
            >

              <Briefcase
                className="
                  h-4 w-4
                  text-[#8EE0B4]
                "
              />

              <span
                className="
                  text-[10px]
                  font-black
                  uppercase
                  tracking-[0.22em]
                  text-[#9FE3BF]
                "
              >
                International Recruitment
              </span>

            </div>

            {/* TITLE */}
            <h1
              className="
                mt-6

                text-[44px]
                font-black

                leading-[0.92]

                tracking-[-0.08em]

                text-white

                sm:text-[58px]

                lg:text-[86px]
              "
            >

              Find Your
              <br />

              Dream Job
              <br />

              Abroad

            </h1>

            {/* DESC */}
            <p
              className="
                mt-6

                max-w-2xl

                text-[14px]
                leading-7

                text-white/70

                lg:text-[16px]
              "
            >

              Explore verified overseas
              opportunities from trusted
              international companies and
              start your global career journey.

            </p>

            {/* SEARCH */}
            <div
              className="
                mt-8

                flex h-14
                items-center
                gap-3

                rounded-[24px]

                border border-white/10

                bg-white/10

                px-4

                backdrop-blur-xl

                lg:max-w-[620px]
              "
            >

              <Search
                className="
                  h-5 w-5
                  text-white/50
                "
              />

              <input
                type="text"
                placeholder="Search overseas jobs..."
                className="
                  h-full
                  w-full

                  bg-transparent

                  text-sm
                  text-white

                  outline-none

                  placeholder:text-white/40
                "
              />

            </div>

            {/* STATS */}
            <div
              className="
                mt-8

                grid grid-cols-3
                gap-3

                max-w-[520px]
              "
            >

              <Stat
                label="Jobs"
                value={`${jobs.length}+`}
              />

              <Stat
                label="Countries"
                value="25+"
              />

              <Stat
                label="Verified"
                value="100%"
              />

            </div>

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <section
        className="
          mx-auto
          max-w-7xl

          px-4
          py-10

          lg:px-8
          lg:py-14
        "
      >

        {/* TOPBAR */}
        <div
          className="
            mb-8

            flex flex-col
            gap-4

            lg:flex-row
            lg:items-end
            lg:justify-between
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
              Available Jobs
            </p>

            <h2
              className="
                mt-2

                text-[34px]
                font-black

                leading-none

                tracking-[-0.06em]

                text-slate-900

                lg:text-[48px]
              "
            >
              Open Positions
            </h2>

          </div>

          <div
            className="
              inline-flex
              h-11
              items-center

              rounded-full

              border border-[#DDEFE3]

              bg-white

              px-5

              text-sm
              font-bold

              text-slate-600
            "
          >

            {jobs.length}
            {" "}
            positions available

          </div>

        </div>

        {/* LOADING */}
        {loading && (

          <div
            className="
              grid gap-4

              md:grid-cols-2
              lg:grid-cols-3
            "
          >

            {[1,2,3,4,5,6].map((i) => (

              <div
                key={i}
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

        {/* GRID */}
        {!loading && (

          <JobGrid
            items={jobs}
          />

        )}

      </section>

    </div>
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
        rounded-2xl

        border border-white/10

        bg-white/5

        p-4

        backdrop-blur-xl
      "
    >

      <h3
        className="
          text-[24px]
          font-black

          tracking-[-0.05em]

          text-white
        "
      >
        {value}
      </h3>

      <p
        className="
          mt-1

          text-[11px]

          text-white/60
        "
      >
        {label}
      </p>

    </div>
  );
}
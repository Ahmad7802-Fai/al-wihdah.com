"use client";

import { useMemo, useState } from "react";

import ApplyButton from "@/app/(public)/jobs/partials/apply-button";

type Props = {
  job?: any;
};

const tabs = [
  "overview",
  "requirements",
  "facilities",
  "contract",
  "company",
];

export default function JobDetail({
  job,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | NORMALIZE
  |--------------------------------------------------------------------------
  */

  const data = useMemo(() => {

    if (!job) {
      return null;
    }

    return job.data || job;

  }, [job]);

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [activeTab, setActiveTab] =
    useState("overview");

  /*
  |--------------------------------------------------------------------------
  | GUARD
  |--------------------------------------------------------------------------
  */

  if (!data) {
    return null;
  }

  /*
  |--------------------------------------------------------------------------
  | SALARY
  |--------------------------------------------------------------------------
  */

  const salary =
    data.salary_to
      ? `${data.salary_from} - ${data.salary_to}`
      : data.salary_from;

  return (
    <section className="bg-[#F6FBF8]">

      {/* HERO */}
      <div
        className="
          relative
          overflow-hidden
          bg-[#005F56]
        "
      >

        {/* glow */}
        <div
          className="
            absolute
            right-[-120px]
            top-[-120px]
            h-[320px]
            w-[320px]
            rounded-full
            bg-[#35C979]/20
            blur-3xl
          "
        />

        <div
          className="
            relative
            mx-auto
            max-w-7xl
            px-4
            pb-10
            pt-16
            lg:px-8
            lg:pb-16
            lg:pt-24
          "
        >

          <div
            className="
              grid
              gap-8
              lg:grid-cols-[1fr_380px]
              lg:items-end
            "
          >

            {/* LEFT */}
            <div>

              {/* COMPANY */}
              <p
                className="
                  text-[11px]
                  font-black
                  uppercase
                  tracking-[0.28em]
                  text-[#86EFAC]
                "
              >
                {data.company_name}
              </p>

              {/* TITLE */}
              <h1
                className="
                  mt-4
                  max-w-4xl
                  text-[46px]
                  font-black
                  leading-[0.92]
                  tracking-[-0.08em]
                  text-white
                  lg:text-[82px]
                "
              >
                {data.title}
              </h1>

              {/* META */}
              <div className="mt-7 flex flex-wrap gap-3">

                <Pill>
                  📍 {data.city},{" "}
                  {data.country?.label}
                </Pill>

                <Pill>
                  💼 {data.job_type}
                </Pill>

                {data.is_urgent && (

                  <Pill>
                    🔥 Urgent
                  </Pill>

                )}

                {data.quota && (

                  <Pill>
                    👥 {data.quota} Slots
                  </Pill>

                )}

              </div>

            </div>

            {/* RIGHT */}
            <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-white/10
                p-6
                backdrop-blur-xl
                lg:p-7
              "
            >

              <p
                className="
                  text-xs
                  font-black
                  uppercase
                  tracking-[0.18em]
                  text-[#A7F3D0]
                "
              >
                Salary Range
              </p>

              <div className="mt-4 flex items-end gap-2">

                <span
                  className="
                    text-[24px]
                    font-black
                    tracking-[-0.04em]
                    text-[#86EFAC]
                  "
                >
                  {data.currency}
                </span>

                <span
                  className="
                    text-[46px]
                    font-black
                    leading-none
                    tracking-[-0.08em]
                    text-white
                  "
                >
                  {salary}
                </span>

              </div>

              <div
                className="
                  mt-6
                  grid
                  grid-cols-2
                  gap-3
                "
              >

                <MiniInfo
                  label="Experience"
                  value={`${data.experience_years || 0} yrs`}
                />

                <MiniInfo
                  label="Contract"
                  value={`${data.contract_duration_months || 0} mo`}
                />

              </div>

              <div className="mt-7">

                <ApplyButton
                  jobId={data.id}
                />

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* BODY */}
      <div
        className="
          mx-auto
          max-w-7xl
          px-4
          py-8
          lg:px-8
          lg:py-12
        "
      >

        {/* TABS */}
        <div
          className="
            no-scrollbar
            flex
            gap-3
            overflow-x-auto
            pb-1
          "
        >

          {tabs.map((tab) => (

            <button
              key={tab}
              onClick={() =>
                setActiveTab(tab)
              }
              className={`
                shrink-0
                rounded-full
                px-5
                py-3
                text-sm
                font-black
                capitalize
                transition-all
                duration-200
                ${
                  activeTab === tab
                    ? "bg-[#005F56] text-white shadow-lg"
                    : "border border-[#DDEFE3] bg-white text-slate-600 hover:border-[#005F56]"
                }
              `}
            >
              {tab}
            </button>

          ))}

        </div>

        {/* PANEL */}
        <div
          className="
            mt-6
            rounded-[32px]
            border
            border-[#E6F0EB]
            bg-white
            p-5
            shadow-[0_10px_40px_rgba(15,23,42,0.04)]
            lg:p-8
          "
        >

          {/* OVERVIEW */}
          {activeTab ===
            "overview" && (

            <div className="grid gap-4 lg:grid-cols-2">

              <Info
                label="Placement Area"
                value={
                  data.placement_area
                }
              />

              <Info
                label="Quota"
                value={
                  data.quota
                }
              />

              <Info
                label="Departure Date"
                value={
                  data.departure_date
                }
              />

              <Info
                label="Deadline"
                value={
                  data.deadline
                }
              />

            </div>
          )}

          {/* REQUIREMENTS */}
          {activeTab ===
            "requirements" && (

            <div className="grid gap-4 lg:grid-cols-2">

              <Info
                label="Gender"
                value={data.gender}
              />

              <Info
                label="Age"
                value={`${data.age_min} - ${data.age_max}`}
              />

              <Info
                label="Experience"
                value={`${data.experience_years} years`}
              />

              <Info
                label="Language"
                value={data.language}
              />

              <Info
                label="Education"
                value={data.education}
              />

              <Info
                label="Passport"
                value={
                  data.passport_required
                    ? "Required"
                    : "Not Required"
                }
              />

            </div>
          )}

          {/* FACILITIES */}
          {activeTab ===
            "facilities" && (

            <div className="grid gap-4 lg:grid-cols-2">

              <Info
                label="Visa"
                value={
                  data.visa_provided
                    ? "Provided"
                    : "No"
                }
              />

              <Info
                label="Ticket"
                value={
                  data.ticket_provided
                    ? "Provided"
                    : "No"
                }
              />

              <Info
                label="Accommodation"
                value={
                  data.accommodation_provided
                    ? "Provided"
                    : "No"
                }
              />

              <Info
                label="Meal"
                value={
                  data.meal_provided
                    ? "Provided"
                    : "No"
                }
              />

            </div>
          )}

          {/* CONTRACT */}
          {activeTab ===
            "contract" && (

            <div className="grid gap-4 lg:grid-cols-2">

              <Info
                label="Job Type"
                value={data.job_type}
              />

              <Info
                label="Duration"
                value={`${data.contract_duration_months} months`}
              />

              <Info
                label="Working Hours"
                value={`${data.working_hours} hours/day`}
              />

              <Info
                label="Working Days"
                value={`${data.working_days} days/week`}
              />

            </div>
          )}

          {/* COMPANY */}
          {activeTab ===
            "company" && (

            <div className="grid gap-4 lg:grid-cols-2">

              <Info
                label="Company"
                value={data.company_name}
              />

              <Info
                label="Address"
                value={data.company_address}
              />

              <Info
                label="Contact"
                value={data.company_contact}
              />

            </div>
          )}

        </div>

      </div>

    </section>
  );
}

/* =========================================================
   PILL
========================================================= */

function Pill({
  children,
}: any) {

  return (
    <div
      className="
        inline-flex
        items-center
        rounded-full
        border
        border-white/10
        bg-white/10
        px-4
        py-2.5
        text-sm
        font-semibold
        text-white
        backdrop-blur
      "
    >
      {children}
    </div>
  );
}

/* =========================================================
   MINI INFO
========================================================= */

function MiniInfo({
  label,
  value,
}: any) {

  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-4
      "
    >

      <p
        className="
          text-[10px]
          font-black
          uppercase
          tracking-[0.16em]
          text-[#A7F3D0]
        "
      >
        {label}
      </p>

      <p
        className="
          mt-2
          text-lg
          font-black
          text-white
        "
      >
        {value || "-"}
      </p>

    </div>
  );
}

/* =========================================================
   INFO CARD
========================================================= */

function Info({
  label,
  value,
}: any) {

  return (
    <div
      className="
        rounded-[24px]
        border
        border-[#EEF4F0]
        bg-[#F8FBF9]
        p-5
      "
    >

      <p
        className="
          text-[10px]
          font-black
          uppercase
          tracking-[0.18em]
          text-[#94A3B8]
        "
      >
        {label}
      </p>

      <p
        className="
          mt-3
          text-[18px]
          font-black
          leading-snug
          tracking-[-0.03em]
          text-[#0F172A]
        "
      >
        {value || "-"}
      </p>

    </div>
  );
}
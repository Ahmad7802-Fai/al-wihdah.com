// src/app/(public)/countries/page.tsx

import {
  ArrowUpRight,
  Briefcase,
  Globe2,
  ShieldCheck,
} from "lucide-react";

/* =========================================================
   DATA
========================================================= */

const countries = [
  {
    name: "Japan",
    jobs: "120+ Jobs",
    desc:
      "Manufacturing, caregiver, hospitality, and engineering sectors.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "South Korea",
    jobs: "95+ Jobs",
    desc:
      "Factory, construction, fisheries, and industrial workforce.",
    image:
      "https://images.unsplash.com/photo-1538485399081-7c897b1e52bb?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Saudi Arabia",
    jobs: "210+ Jobs",
    desc:
      "Domestic worker, driver, hospitality, and healthcare positions.",
    image:
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Qatar",
    jobs: "80+ Jobs",
    desc:
      "Construction, technician, logistics, and maintenance jobs.",
    image:
      "https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Taiwan",
    jobs: "150+ Jobs",
    desc:
      "Electronics manufacturing and production industry opportunities.",
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "UAE",
    jobs: "130+ Jobs",
    desc:
      "Hospitality, retail, aviation, and office administration.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Turkey",
    jobs: "70+ Jobs",
    desc:
      "Hospitality, tourism, culinary, and international trading sectors.",
    image:
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Germany",
    jobs: "160+ Jobs",
    desc:
      "Engineering, nursing, manufacturing, and logistics opportunities.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Netherlands",
    jobs: "75+ Jobs",
    desc:
      "Agriculture, greenhouse, warehouse, and logistics workforce.",
    image:
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Poland",
    jobs: "90+ Jobs",
    desc:
      "Factory production, construction, and industrial manufacturing jobs.",
    image:
      "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Romania",
    jobs: "65+ Jobs",
    desc:
      "Construction, hospitality, farming, and transportation industries.",
    image:
      "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Hungary",
    jobs: "55+ Jobs",
    desc:
      "Automotive manufacturing and industrial production opportunities.",
    image:
      "https://images.unsplash.com/photo-1549877452-9c387954fbc2?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Czech Republic",
    jobs: "85+ Jobs",
    desc:
      "Warehouse, logistics, hospitality, and factory employment sectors.",
    image:
      "https://images.unsplash.com/photo-1541849546-216549ae216d?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Slovakia",
    jobs: "45+ Jobs",
    desc:
      "Industrial workforce and automotive manufacturing placements.",
    image:
      "https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Croatia",
    jobs: "40+ Jobs",
    desc:
      "Seasonal tourism, hospitality, and restaurant opportunities.",
    image:
      "https://images.unsplash.com/photo-1555990538-1739239d765b?q=80&w=1400&auto=format&fit=crop",
  },

  {
    name: "Serbia",
    jobs: "35+ Jobs",
    desc:
      "Agriculture, construction, and factory workforce recruitment.",
    image:
      "https://images.unsplash.com/photo-1591289009723-aef1f0a5f8f5?q=80&w=1400&auto=format&fit=crop",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function CountriesPage() {

  return (

    <div className="bg-[#F7FAF8]">

      {/* HERO */}
      <section
        className="
          relative overflow-hidden
          bg-[#005F56]
          text-white
        "
      >

        {/* BG */}
        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_35%)]
          "
        />

        <div
          className="
            absolute
            -right-24 top-0
            h-[340px] w-[340px]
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
            pb-16
            pt-24
            lg:px-8
            lg:pb-24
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

              <Globe2 className="h-4 w-4 text-[#8EE0B4]" />

              <span
                className="
                  text-[10px]
                  font-black
                  uppercase
                  tracking-[0.22em]
                  text-[#9FE3BF]
                "
              >
                Overseas Destination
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
                lg:text-[88px]
              "
            >

              Work
              <br />

              Around
              <br />

              The World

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

              Explore verified destination
              countries with thousands of
              international career opportunities
              from trusted overseas companies.

            </p>

            {/* STATS */}
            <div
              className="
                mt-8
                grid max-w-[560px]
                grid-cols-3
                gap-3
              "
            >

              <Stat
                icon={Globe2}
                value="25+"
                label="Countries"
              />

              <Stat
                icon={Briefcase}
                value="500+"
                label="Open Jobs"
              />

              <Stat
                icon={ShieldCheck}
                value="100%"
                label="Verified"
              />

            </div>

          </div>

        </div>

      </section>

      {/* LIST */}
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

        {/* HEADER */}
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
              Destination Countries
            </p>

            <h2
              className="
                mt-2
                text-[34px]
                font-black
                leading-none
                tracking-[-0.06em]
                text-slate-900
                lg:text-[52px]
              "
            >
              Available Countries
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

            {countries.length}
            {" "}
            countries available

          </div>

        </div>

        {/* GRID */}
        <div
          className="
            grid gap-5
            md:grid-cols-2
            lg:grid-cols-3
          "
        >

          {countries.map((country) => (

            <div
              key={country.name}
              className="
                group
                overflow-hidden
                rounded-[34px]
                border border-white/70
                bg-white
                shadow-[0_10px_40px_rgba(15,23,42,0.05)]
                transition
                hover:-translate-y-1
              "
            >

              {/* IMAGE */}
              <div className="relative h-[240px] overflow-hidden">

                <img
                  src={country.image}
                  alt={country.name}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-105
                  "
                />

                {/* OVERLAY */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/70
                    via-black/10
                    to-transparent
                  "
                />

                {/* JOBS */}
                <div
                  className="
                    absolute
                    left-5 top-5
                    rounded-full
                    bg-white/90
                    px-3 py-1
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.18em]
                    text-[#005F56]
                    backdrop-blur
                  "
                >
                  {country.jobs}
                </div>

                {/* COUNTRY */}
                <div className="absolute bottom-5 left-5">

                  <h3
                    className="
                      text-[34px]
                      font-black
                      leading-none
                      tracking-[-0.06em]
                      text-white
                    "
                  >
                    {country.name}
                  </h3>

                </div>

              </div>

              {/* CONTENT */}
              <div className="p-5">

                <p
                  className="
                    text-[13px]
                    leading-7
                    text-slate-500
                  "
                >
                  {country.desc}
                </p>

                {/* FOOTER */}
                <div
                  className="
                    mt-5
                    flex items-center
                    justify-between
                    border-t border-[#EEF4F0]
                    pt-5
                  "
                >

                  <div
                    className="
                      rounded-full
                      bg-[#F4FAF5]
                      px-3 py-1
                      text-[10px]
                      font-black
                      uppercase
                      tracking-[0.18em]
                      text-[#0B8F55]
                    "
                  >
                    Verified
                  </div>

                  <button
                    className="
                      flex h-11 w-11
                      items-center
                      justify-center
                      rounded-2xl
                      bg-[#005F56]
                      text-white
                      transition
                      hover:bg-[#014737]
                    "
                  >

                    <ArrowUpRight className="h-4 w-4" />

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({
  icon: Icon,
  value,
  label,
}: any) {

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

      <Icon className="h-4 w-4 text-[#9FE3BF]" />

      <h3
        className="
          mt-3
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
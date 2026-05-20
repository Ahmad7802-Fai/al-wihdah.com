// components/home/hero.tsx

import Link from "next/link";

import {
  ArrowRight,
  Briefcase,
  Globe,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {

  return (

    <section
      className="
        relative
        overflow-hidden
        text-white
      "
    >

      {/* BACKGROUND IMAGE */}
      <div
        className="
          absolute inset-0
          bg-cover bg-center
        "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop')",
        }}
      />

      {/* DARK OVERLAY */}
      <div
        className="
          absolute inset-0
          bg-[#003B35]/85
        "
      />

      {/* GLOW */}
      <div
        className="
          absolute inset-0

          bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.10),transparent_35%)]
        "
      />

      <div
        className="
          absolute
          -top-32
          right-[-120px]

          h-[320px]
          w-[320px]

          rounded-full

          bg-[#35C979]/20

          blur-3xl
        "
      />

      {/* CONTAINER */}
      <div
        className="
          relative
          z-10

          mx-auto
          max-w-7xl

          px-4
          pb-14
          pt-24

          lg:grid
          lg:grid-cols-[1fr_380px]
          lg:items-center
          lg:gap-12

          lg:px-8
          lg:pb-24
          lg:pt-32
        "
      >

        {/* LEFT */}
        <div className="max-w-3xl">

          {/* BADGE */}
          <div
            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              border border-white/10

              bg-white/10

              px-4 py-2

              backdrop-blur-xl
            "
          >

            <ShieldCheck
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

                text-[#B8F0D0]
              "
            >
              Trusted Recruitment Platform
            </span>

          </div>

          {/* TITLE */}
          <h1
            className="
              mt-6

              text-[46px]
              font-black

              leading-[0.9]

              tracking-[-0.08em]

              text-white

              sm:text-[62px]

              lg:text-[88px]
            "
          >

            Build
            <br />

            Your Career
            <br />

            Abroad

          </h1>

          {/* DESC */}
          <p
            className="
              mt-6

              max-w-[640px]

              text-[14px]
              leading-7

              text-white/75

              lg:text-[15px]
            "
          >

            Platform digital resmi
            penyaluran tenaga kerja luar negeri
            dengan sistem recruitment modern,
            aman, cepat, dan transparan.

          </p>

          {/* ACTION */}
          <div
            className="
              mt-8

              flex flex-col
              gap-3

              sm:flex-row
            "
          >

            <Link
              href="/jobs"
              className="
                group

                flex h-12
                items-center
                justify-center
                gap-2

                rounded-2xl

                bg-white

                px-6

                text-sm
                font-black

                text-[#005F56]

                transition

                hover:scale-[1.02]
              "
            >

              Cari Lowongan

              <ArrowRight
                className="
                  h-4 w-4

                  transition

                  group-hover:translate-x-1
                "
              />

            </Link>

            <Link
              href="/register"
              className="
                flex h-12
                items-center
                justify-center

                rounded-2xl

                border border-white/10

                bg-white/10

                px-6

                text-sm
                font-bold

                text-white

                backdrop-blur-xl

                transition

                hover:bg-white/15
              "
            >
              Register Candidate
            </Link>

          </div>

          {/* STATS */}
          <div
            className="
              mt-10

              grid grid-cols-3
              gap-3

              sm:max-w-[540px]
            "
          >

            <Stat
              icon={Globe}
              label="Countries"
              value="25+"
            />

            <Stat
              icon={Briefcase}
              label="Jobs"
              value="250+"
            />

            <Stat
              icon={ShieldCheck}
              label="Verified"
              value="100%"
            />

          </div>

        </div>

        {/* RIGHT */}
        <div className="mt-10 hidden lg:block">

          <div
            className="
              overflow-hidden

              rounded-[36px]

              border border-white/10

              bg-white/10

              p-5

              backdrop-blur-2xl
            "
          >

            {/* TOP */}
            <div
              className="
                flex items-start
                justify-between
              "
            >

              <div>

                <p
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.22em]

                    text-[#B8F0D0]
                  "
                >
                  AI Recruitment
                </p>

                <h3
                  className="
                    mt-2

                    text-[38px]
                    font-black

                    leading-none

                    tracking-[-0.06em]
                  "
                >
                  Al Wihdah
                </h3>

              </div>

              <div
                className="
                  h-14 w-14

                  rounded-2xl

                  bg-[#35C979]
                "
              />

            </div>

            {/* CARD */}
            <div className="mt-6 space-y-3">

              <div
                className="
                  rounded-[30px]

                  bg-[#0B8F55]/90

                  p-5
                "
              >

                <p className="text-xs text-white/70">
                  Fast Placement
                </p>

                <h4
                  className="
                    mt-2

                    text-[28px]
                    font-black

                    leading-[1]

                    tracking-[-0.05em]
                  "
                >
                  Verified
                  <br />
                  Global Jobs
                </h4>

              </div>

              <div className="grid grid-cols-2 gap-3">

                <MiniCard
                  label="Candidates"
                  value="12K+"
                />

                <MiniCard
                  label="Success"
                  value="98%"
                  green
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({
  icon: Icon,
  label,
  value,
}: any) {

  return (

    <div
      className="
        rounded-2xl

        border border-white/10

        bg-white/10

        p-4

        backdrop-blur-xl
      "
    >

      <Icon
        className="
          h-4 w-4
          text-[#B8F0D0]
        "
      />

      <p
        className="
          mt-3

          text-[22px]
          font-black

          tracking-[-0.05em]
        "
      >
        {value}
      </p>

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

/* =========================================================
   MINI CARD
========================================================= */

function MiniCard({
  label,
  value,
  green = false,
}: any) {

  return (

    <div
      className={`
        rounded-[28px]
        p-5

        ${
          green

            ? "bg-[#35C979] text-white"

            : "bg-[#014737]/90 text-white"
        }
      `}
    >

      <p className="text-xs text-white/70">
        {label}
      </p>

      <h4
        className="
          mt-2

          text-[28px]
          font-black

          tracking-[-0.05em]
        "
      >
        {value}
      </h4>

    </div>
  );
}
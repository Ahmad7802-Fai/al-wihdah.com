// src/app/(public)/about/page.tsx

import Link from "next/link";

import {
  ArrowRight,
  Briefcase,
  Globe2,
  ShieldCheck,
  Users2,
} from "lucide-react";

/* =========================================================
   PAGE
========================================================= */

export default function AboutPage() {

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
            -right-20 top-0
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
            grid
            max-w-7xl
            gap-10
            px-4
            pb-16
            pt-24

            lg:grid-cols-[1fr_420px]
            lg:items-center
            lg:px-8
            lg:pb-24
            lg:pt-32
          "
        >

          {/* LEFT */}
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

              <ShieldCheck className="h-4 w-4 text-[#8EE0B4]" />

              <span
                className="
                  text-[10px]
                  font-black
                  uppercase
                  tracking-[0.22em]
                  text-[#9FE3BF]
                "
              >
                Trusted Overseas Recruitment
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

              Connecting
              <br />

              Indonesian Talent
              <br />

              To The World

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

              Al Wihdah adalah platform
              recruitment internasional modern
              yang membantu tenaga kerja
              Indonesia mendapatkan peluang
              kerja resmi dan terpercaya di
              berbagai negara.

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
                  flex h-12
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-white
                  px-5
                  text-sm
                  font-black
                  text-[#005F56]
                  transition
                  hover:scale-[1.02]
                "
              >

                Explore Jobs

                <ArrowRight className="h-4 w-4" />

              </Link>

              <Link
                href="/register"
                className="
                  flex h-12
                  items-center
                  justify-center
                  rounded-2xl
                  border border-white/10
                  bg-white/5
                  px-5
                  text-sm
                  font-bold
                  text-white
                  backdrop-blur-xl
                "
              >
                Register Candidate
              </Link>

            </div>

          </div>

          {/* RIGHT */}
          <div className="hidden lg:block">

            <div
              className="
                overflow-hidden
                rounded-[34px]
                border border-white/10
                bg-white/5
                p-5
                backdrop-blur-xl
              "
            >

              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1400&auto=format&fit=crop"
                alt="About Al Wihdah"
                className="
                  h-[420px]
                  w-full
                  rounded-[28px]
                  object-cover
                "
              />

            </div>

          </div>

        </div>

      </section>

      {/* STATS */}
      <section
        className="
          mx-auto
          -mt-8
          grid
          max-w-7xl
          gap-4
          px-4
          relative z-10

          md:grid-cols-2
          lg:grid-cols-4
          lg:px-8
        "
      >

        <Stat
          icon={Users2}
          value="12K+"
          label="Candidates"
        />

        <Stat
          icon={Briefcase}
          value="500+"
          label="Job Openings"
        />

        <Stat
          icon={Globe2}
          value="25+"
          label="Countries"
        />

        <Stat
          icon={ShieldCheck}
          value="100%"
          label="Verified Jobs"
        />

      </section>

      {/* ABOUT */}
      <section
        className="
          mx-auto
          max-w-7xl
          px-4
          py-14
          lg:px-8
          lg:py-24
        "
      >

        <div
          className="
            grid gap-10
            lg:grid-cols-2
            lg:items-center
          "
        >

          {/* IMAGE */}
          <div>

            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1400&auto=format&fit=crop"
              alt="Company"
              className="
                h-[520px]
                w-full
                rounded-[36px]
                object-cover
                shadow-[0_20px_60px_rgba(15,23,42,0.08)]
              "
            />

          </div>

          {/* CONTENT */}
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
              About Company
            </p>

            <h2
              className="
                mt-3
                text-[38px]
                font-black
                leading-[0.95]
                tracking-[-0.07em]
                text-slate-900
                lg:text-[64px]
              "
            >

              Modern
              <br />

              International
              <br />

              Recruitment

            </h2>

            <p
              className="
                mt-6
                text-[15px]
                leading-8
                text-slate-500
              "
            >

              Kami menghadirkan sistem
              recruitment digital modern yang
              aman, transparan, dan efisien
              untuk membantu kandidat
              mendapatkan pekerjaan luar negeri
              secara legal dan terpercaya.

            </p>

            {/* FEATURES */}
            <div className="mt-8 space-y-4">

              <Feature
                title="Verified Overseas Jobs"
                desc="Seluruh lowongan diverifikasi langsung sebelum dipublikasikan."
              />

              <Feature
                title="Digital Recruitment System"
                desc="Apply pekerjaan dan upload dokumen langsung dari dashboard."
              />

              <Feature
                title="Professional Assistance"
                desc="Didukung tim profesional selama proses recruitment."
              />

            </div>

          </div>

        </div>

      </section>

      {/* VISION */}
      <section className="bg-white">

        <div
          className="
            mx-auto
            grid
            max-w-7xl
            gap-5
            px-4
            py-12

            lg:grid-cols-2
            lg:px-8
            lg:py-20
          "
        >

          <VisionCard
            title="Our Vision"
            desc="Menjadi platform recruitment internasional terpercaya yang menghubungkan talenta Indonesia dengan peluang kerja global."
          />

          <VisionCard
            title="Our Mission"
            desc="Menyediakan sistem recruitment digital modern yang aman, cepat, dan transparan bagi seluruh kandidat."
          />

        </div>

      </section>

      {/* CTA */}
      <section
        className="
          mx-auto
          max-w-7xl
          px-4
          py-12
          lg:px-8
          lg:py-20
        "
      >

        <div
          className="
            overflow-hidden
            rounded-[40px]
            bg-[#005F56]
            p-8
            text-white
            lg:p-14
          "
        >

          <p
            className="
              text-[10px]
              font-black
              uppercase
              tracking-[0.32em]
              text-[#9FE3BF]
            "
          >
            Start Your Global Career
          </p>

          <h2
            className="
              mt-4
              text-[40px]
              font-black
              leading-[0.92]
              tracking-[-0.07em]
              lg:text-[72px]
            "
          >

            Ready To Work
            <br />

            Abroad?

          </h2>

          <p
            className="
              mt-5
              max-w-2xl
              text-[14px]
              leading-7
              text-white/70
            "
          >

            Bergabung bersama ribuan kandidat
            lainnya dan mulai perjalanan karir
            internasional Anda hari ini.

          </p>

          <div
            className="
              mt-8
              flex flex-col
              gap-3
              sm:flex-row
            "
          >

            <Link
              href="/register"
              className="
                flex h-12
                items-center
                justify-center
                rounded-2xl
                bg-white
                px-5
                text-sm
                font-black
                text-[#005F56]
              "
            >
              Register Candidate
            </Link>

            <Link
              href="/jobs"
              className="
                flex h-12
                items-center
                justify-center
                rounded-2xl
                border border-white/10
                bg-white/5
                px-5
                text-sm
                font-bold
                text-white
              "
            >
              Browse Jobs
            </Link>

          </div>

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
        rounded-[30px]
        border border-white/60
        bg-white/90
        p-5
        shadow-[0_10px_40px_rgba(15,23,42,0.05)]
        backdrop-blur-xl
      "
    >

      <Icon className="h-5 w-5 text-[#005F56]" />

      <h3
        className="
          mt-4
          text-[34px]
          font-black
          leading-none
          tracking-[-0.06em]
          text-slate-900
        "
      >
        {value}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {label}
      </p>

    </div>
  );
}

/* =========================================================
   FEATURE
========================================================= */

function Feature({
  title,
  desc,
}: any) {

  return (

    <div
      className="
        rounded-[28px]
        border border-[#E7EFEA]
        bg-white
        p-5
      "
    >

      <h3
        className="
          text-[18px]
          font-black
          tracking-[-0.04em]
          text-slate-900
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-2
          text-[14px]
          leading-7
          text-slate-500
        "
      >
        {desc}
      </p>

    </div>
  );
}

/* =========================================================
   VISION CARD
========================================================= */

function VisionCard({
  title,
  desc,
}: any) {

  return (

    <div
      className="
        rounded-[34px]
        border border-[#E7EFEA]
        bg-[#F8FBF9]
        p-8
      "
    >

      <h3
        className="
          text-[32px]
          font-black
          tracking-[-0.06em]
          text-slate-900
        "
      >
        {title}
      </h3>

      <p
        className="
          mt-4
          text-[15px]
          leading-8
          text-slate-500
        "
      >
        {desc}
      </p>

    </div>
  );
}
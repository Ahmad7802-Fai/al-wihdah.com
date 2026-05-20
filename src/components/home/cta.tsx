import Link from "next/link";

import {
  ArrowRight,
  Globe,
} from "lucide-react";

export default function CTA() {

  return (

    <section
      className="
        overflow-hidden
        bg-white
        py-12
        lg:py-20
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

        <div
          className="
            relative
            overflow-hidden

            rounded-[36px]

            bg-[#005F56]

            px-5 py-10

            text-white

            lg:px-14
            lg:py-16
          "
        >

          {/* glow */}
          <div
            className="
              absolute
              -right-20 -top-20

              h-72 w-72
              rounded-full

              bg-white/10

              blur-3xl
            "
          />

          <div
            className="
              absolute
              bottom-0 left-0

              h-52 w-52
              rounded-full

              bg-[#35C979]/20

              blur-3xl
            "
          />

          {/* content */}
          <div
            className="
              relative
              z-10
            "
          >

            {/* badge */}
            <div
              className="
                inline-flex
                items-center
                gap-2

                rounded-full

                border border-white/10

                bg-white/5

                px-4 py-2

                backdrop-blur
              "
            >

              <Globe className="h-4 w-4 text-[#8EE0B4]" />

              <span
                className="
                  text-[10px]
                  font-black
                  uppercase
                  tracking-[0.28em]
                  text-[#8EE0B4]
                "
              >
                Start Today
              </span>

            </div>

            {/* heading */}
            <h2
              className="
                mt-6

                text-[42px]
                font-black

                leading-[0.9]

                tracking-[-0.08em]

                text-white

                lg:text-[78px]
              "
            >

              Ready To
              <br />

              Work Abroad?

            </h2>

            {/* desc */}
            <p
              className="
                mt-5

                max-w-2xl

                text-[14px]
                leading-7

                text-white/70

                lg:text-[15px]
              "
            >

              Bergabung bersama ribuan kandidat
              dan mulai perjalanan karir
              internasional Anda dengan sistem
              recruitment modern, aman,
              transparan, dan terpercaya.

            </p>

            {/* actions */}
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
                  group

                  flex h-12
                  items-center
                  justify-center
                  gap-2

                  rounded-2xl

                  bg-white

                  px-6

                  text-[13px]
                  font-black

                  text-[#005F56]

                  transition

                  hover:scale-[0.98]
                "
              >

                Register Candidate

                <ArrowRight
                  className="
                    h-4 w-4

                    transition

                    group-hover:translate-x-1
                  "
                />

              </Link>

              <Link
                href="/jobs"
                className="
                  flex h-12
                  items-center
                  justify-center

                  rounded-2xl

                  border border-white/15

                  bg-white/5

                  px-6

                  text-[13px]
                  font-bold

                  text-white

                  backdrop-blur

                  transition

                  hover:bg-white/10
                "
              >
                Browse Jobs
              </Link>

            </div>

            {/* stats */}
            <div
              className="
                mt-10

                grid grid-cols-3
                gap-3

                lg:max-w-xl
              "
            >

              {[
                {
                  label:
                    "Candidates",
                  value: "12K+",
                },
                {
                  label: "Jobs",
                  value: "250+",
                },
                {
                  label:
                    "Countries",
                  value: "25+",
                },
              ].map((item) => (

                <div
                  key={item.label}
                  className="
                    rounded-2xl

                    border border-white/10

                    bg-white/5

                    p-4

                    backdrop-blur
                  "
                >

                  <h3
                    className="
                      text-[22px]
                      font-black

                      tracking-[-0.05em]
                    "
                  >
                    {item.value}
                  </h3>

                  <p
                    className="
                      mt-1

                      text-[11px]

                      text-white/60
                    "
                  >
                    {item.label}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
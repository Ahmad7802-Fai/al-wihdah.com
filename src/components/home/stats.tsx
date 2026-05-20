// components/home/stats.tsx

import {
  Briefcase,
  Globe,
  ShieldCheck,
  Users,
} from "lucide-react";

const stats = [

  {
    label: "Candidate Active",
    value: "12K+",
    icon: Users,
  },

  {
    label: "Job Openings",
    value: "250+",
    icon: Briefcase,
  },

  {
    label: "Countries",
    value: "25+",
    icon: Globe,
  },

  {
    label: "Successful Placement",
    value: "8.5K+",
    icon: ShieldCheck,
  },
];

export default function Stats() {

  return (

    <section
      className="
        relative z-10
        -mt-6
        px-4
        lg:-mt-10
        lg:px-8
      "
    >

      <div
        className="
          mx-auto
          grid max-w-7xl
          gap-3

          sm:grid-cols-2

          lg:grid-cols-4
        "
      >

        {stats.map((item) => {

          const Icon =
            item.icon;

          return (

            <div
              key={item.label}
              className="
                group
                relative overflow-hidden
                rounded-3xl
                border border-white/60
                bg-white/75
                p-5
                shadow-[0_10px_40px_rgba(15,23,42,0.06)]
                backdrop-blur-xl
                transition
                hover:-translate-y-1
              "
            >

              {/* glow */}
              <div
                className="
                  absolute right-0 top-0
                  h-24 w-24
                  rounded-full
                  bg-[#005F56]/5
                  blur-2xl
                "
              />

              {/* icon */}
              <div
                className="
                  relative
                  flex h-11 w-11
                  items-center justify-center
                  rounded-2xl
                  bg-[#005F56]/8
                "
              >

                <Icon className="h-5 w-5 text-[#005F56]" />

              </div>

              {/* content */}
              <div className="relative mt-5">

                <h3
                  className="
                    text-[34px]
                    font-black
                    leading-none
                    tracking-[-0.07em]
                    text-[#0F172A]

                    lg:text-[40px]
                  "
                >
                  {item.value}
                </h3>

                <p
                  className="
                    mt-2
                    text-[12px]
                    font-medium
                    text-slate-500
                  "
                >
                  {item.label}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}
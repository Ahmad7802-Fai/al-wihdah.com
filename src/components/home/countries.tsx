"use client";

import { Globe } from "lucide-react";

const countries = [
  "Japan",
  "South Korea",
  "Saudi Arabia",
  "Qatar",
  "Taiwan",
  "UAE",
  "Turkey",
];

export default function Countries() {

  return (

    <section className="overflow-hidden bg-white py-12 lg:py-20">

      <div className="mx-auto max-w-7xl px-4 lg:px-8">

        {/* HEADER */}
        <div className="mb-8 lg:mb-12">

          <p
            className="
              text-[10px]
              font-black
              uppercase
              tracking-[0.32em]
              text-[#35C979]
            "
          >
            Destination Countries
          </p>

          <h2
            className="
              mt-3
              text-[38px]
              font-black
              leading-[0.92]
              tracking-[-0.07em]
              text-slate-900
              lg:text-[64px]
            "
          >
            Work Around
            <br />
            The World
          </h2>

        </div>

        {/* SLIDER */}
        <div className="relative overflow-hidden">

          <div className="countries-slider flex w-max gap-4">

            {[...countries, ...countries].map(
              (
                country,
                index
              ) => (

                <div
                  key={index}
                  className="
                    min-w-[260px]
                    rounded-[32px]
                    border border-[#E8F0EC]
                    bg-[#F8FBF9]
                    p-5
                    shadow-[0_10px_40px_rgba(15,23,42,0.04)]
                    lg:min-w-[320px]
                  "
                >

                  <div
                    className="
                      flex h-12 w-12
                      items-center justify-center
                      rounded-2xl
                      bg-[#005F56]/10
                    "
                  >

                    <Globe className="h-5 w-5 text-[#005F56]" />

                  </div>

                  <div className="mt-8">

                    <p
                      className="
                        text-[10px]
                        font-black
                        uppercase
                        tracking-[0.2em]
                        text-[#35C979]
                      "
                    >
                      Overseas
                    </p>

                    <h3
                      className="
                        mt-3
                        text-[32px]
                        font-black
                        tracking-[-0.06em]
                        text-slate-900
                      "
                    >
                      {country}
                    </h3>

                    <p
                      className="
                        mt-3
                        text-[13px]
                        leading-7
                        text-slate-500
                      "
                    >
                      Peluang kerja resmi dengan
                      sistem penempatan aman dan
                      terpercaya.
                    </p>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      </div>

    </section>
  );
}
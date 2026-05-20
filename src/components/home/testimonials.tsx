// src/components/home/testimonials.tsx

"use client";

import {
  Quote,
  Star,
} from "lucide-react";

/* =========================================================
   DATA
========================================================= */

const testimonials = [
  {
    name: "Ahmad Fauzi",
    country: "Japan",
    text:
      "Proses recruitment sangat cepat dan transparan dari awal sampai keberangkatan.",
  },
  {
    name: "Rizki Ramadhan",
    country: "South Korea",
    text:
      "Platform digitalnya sangat memudahkan upload dokumen dan apply pekerjaan.",
  },
  {
    name: "Budi Santoso",
    country: "Qatar",
    text:
      "Semua lowongan verified dan proses interview berjalan profesional.",
  },
  {
    name: "Fajar Hidayat",
    country: "Saudi Arabia",
    text:
      "Saya mendapatkan pekerjaan lebih cepat dibanding agency sebelumnya.",
  },
  {
    name: "Ilham Maulana",
    country: "Taiwan",
    text:
      "Tracking application sangat jelas dan realtime langsung dari dashboard.",
  },
  {
    name: "Andika Putra",
    country: "UAE",
    text:
      "Support tim sangat responsif dan membantu selama proses recruitment.",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function Testimonials() {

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

        {/* HEADER */}
        <div
          className="
            flex flex-col
            gap-5

            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >

          <div className="max-w-2xl">

            <p
              className="
                text-[10px]
                font-black
                uppercase
                tracking-[0.34em]
                text-[#35C979]
              "
            >
              Testimonials
            </p>

            <h2
              className="
                mt-3

                text-[42px]
                font-black

                leading-[0.9]

                tracking-[-0.08em]

                text-slate-900

                lg:text-[72px]
              "
            >

              What Our
              <br />

              Candidates
              <br />

              Say

            </h2>

          </div>

          <p
            className="
              max-w-md

              text-[14px]
              leading-7

              text-slate-500
            "
          >

            Ribuan kandidat telah berhasil
            bekerja di luar negeri melalui
            sistem recruitment modern dan
            terpercaya.

          </p>

        </div>

        {/* SLIDER */}
        <div
          className="
            relative
            mt-10
            overflow-hidden
          "
        >

          <div
            className="
              testimonials-slider
              flex gap-4
            "
          >

            {[
              ...testimonials,
              ...testimonials,
            ].map(
              (
                item,
                index
              ) => (

                <div
                  key={index}
                  className="
                    group
                    relative

                    min-w-[320px]
                    max-w-[320px]

                    overflow-hidden

                    rounded-[32px]

                    border border-[#E8F0EC]

                    bg-[#F8FBF9]

                    p-5

                    shadow-[0_10px_40px_rgba(15,23,42,0.05)]

                    transition

                    hover:-translate-y-1

                    lg:min-w-[380px]
                    lg:max-w-[380px]
                  "
                >

                  {/* glow */}
                  <div
                    className="
                      absolute
                      -right-10 -top-10

                      h-32 w-32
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
                    "
                  >

                    <div
                      className="
                        flex h-12 w-12
                        items-center
                        justify-center

                        rounded-2xl

                        bg-[#005F56]/10
                      "
                    >

                      <Quote
                        className="
                          h-5 w-5
                          text-[#005F56]
                        "
                      />

                    </div>

                    <div className="flex gap-1">

                      {[1, 2, 3, 4, 5].map((star) => (

                        <Star
                          key={star}
                          className="
                            h-4 w-4
                            fill-[#35C979]
                            text-[#35C979]
                          "
                        />

                      ))}

                    </div>

                  </div>

                  {/* TEXT */}
                  <p
                    className="
                      relative

                      mt-8

                      text-[14px]
                      leading-8

                      text-slate-600
                    "
                  >
                    "{item.text}"
                  </p>

                  {/* USER */}
                  <div
                    className="
                      relative

                      mt-8

                      border-t border-[#E8F0EC]

                      pt-5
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
                      {item.name}
                    </h3>

                    <p
                      className="
                        mt-1
                        text-[13px]
                        text-slate-500
                      "
                    >
                      Working in {item.country}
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
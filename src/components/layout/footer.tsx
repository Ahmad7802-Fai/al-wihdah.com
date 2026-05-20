// src/components/layout/footer.tsx

import Link from "next/link";

import {
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {

  return (

    <footer
      className="
        relative
        overflow-hidden

        bg-[#014737]

        text-white
      "
    >

      {/* glow */}
      <div
        className="
          absolute
          left-0 top-0

          h-72 w-72
          rounded-full

          bg-[#35C979]/10

          blur-3xl
        "
      />

      <div
        className="
          relative

          mx-auto
          max-w-7xl

          px-4
          py-10

          lg:px-8
          lg:py-14
        "
      >

        {/* TOP */}
        <div
          className="
            flex flex-col
            gap-10

            border-b border-white/10

            pb-10

            lg:flex-row
            lg:justify-between
          "
        >

          {/* BRAND */}
          <div className="max-w-sm">

            <div
              className="
                flex items-center
                gap-3
              "
            >

              <div
                className="
                  flex h-12 w-12
                  items-center
                  justify-center

                  rounded-2xl

                  bg-white/10

                  backdrop-blur
                "
              >

                <Globe
                  className="
                    h-5 w-5
                    text-[#8EE0B4]
                  "
                />

              </div>

              <div>

                <h3
                  className="
                    text-[30px]
                    font-black

                    tracking-[-0.06em]
                  "
                >
                  Al Wihdah
                </h3>

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.28em]

                    text-white/45
                  "
                >
                  International Recruitment
                </p>

              </div>

            </div>

            <p
              className="
                mt-5

                text-[13px]
                leading-7

                text-white/60
              "
            >

              Platform recruitment tenaga kerja
              luar negeri dengan sistem digital
              modern, aman, transparan, dan
              terpercaya.

            </p>

            {/* SOCIAL */}
            <div
              className="
                mt-6
                flex items-center
                gap-3
              "
            >

              <a
                href="#"
                className="
                  flex h-11 w-11
                  items-center
                  justify-center

                  rounded-2xl

                  border border-white/10

                  bg-white/5

                  text-white/70

                  transition

                  hover:bg-white/10
                  hover:text-white
                "
              >
                ◎
              </a>

              <a
                href="#"
                className="
                  flex h-11 w-11
                  items-center
                  justify-center

                  rounded-2xl

                  border border-white/10

                  bg-white/5

                  text-white/70

                  transition

                  hover:bg-white/10
                  hover:text-white
                "
              >
                𝕏
              </a>

              <a
                href="#"
                className="
                  flex h-11 w-11
                  items-center
                  justify-center

                  rounded-2xl

                  border border-white/10

                  bg-white/5

                  text-white/70

                  transition

                  hover:bg-white/10
                  hover:text-white
                "
              >
                in
              </a>

            </div>

          </div>

          {/* LINKS */}
          <div
            className="
              grid gap-8

              sm:grid-cols-2
              lg:grid-cols-3
            "
          >

            {/* MENU */}
            <div>

              <h4
                className="
                  text-[11px]
                  font-black
                  uppercase
                  tracking-[0.24em]

                  text-[#8EE0B4]
                "
              >
                Navigation
              </h4>

              <div
                className="
                  mt-4
                  flex flex-col
                  gap-3
                "
              >

                <FooterLink
                  href="/"
                  label="Home"
                />

                <FooterLink
                  href="/jobs"
                  label="Jobs"
                />

                <FooterLink
                  href="/countries"
                  label="Countries"
                />

                <FooterLink
                  href="/about"
                  label="About"
                />

              </div>

            </div>

            {/* LEGAL */}
            <div>

              <h4
                className="
                  text-[11px]
                  font-black
                  uppercase
                  tracking-[0.24em]

                  text-[#8EE0B4]
                "
              >
                Legal
              </h4>

              <div
                className="
                  mt-4
                  flex flex-col
                  gap-3
                "
              >

                <FooterLink
                  href="#"
                  label="Privacy Policy"
                />

                <FooterLink
                  href="#"
                  label="Terms & Conditions"
                />

                <FooterLink
                  href="#"
                  label="Support Center"
                />

              </div>

            </div>

            {/* CONTACT */}
            <div>

              <h4
                className="
                  text-[11px]
                  font-black
                  uppercase
                  tracking-[0.24em]

                  text-[#8EE0B4]
                "
              >
                Contact
              </h4>

              <div
                className="
                  mt-4
                  flex flex-col
                  gap-4
                "
              >

                <div className="flex gap-3">

                  <Mail
                    className="
                      mt-0.5
                      h-4 w-4

                      text-[#8EE0B4]
                    "
                  />

                  <p
                    className="
                      text-[13px]
                      text-white/60
                    "
                  >
                    info@al-wihdah.com
                  </p>

                </div>

                <div className="flex gap-3">

                  <Phone
                    className="
                      mt-0.5
                      h-4 w-4

                      text-[#8EE0B4]
                    "
                  />

                  <p
                    className="
                      text-[13px]
                      text-white/60
                    "
                  >
                    +62 812 8782 4308
                  </p>

                </div>

                <div className="flex gap-3">

                  <MapPin
                    className="
                      mt-0.5
                      h-4 w-4

                      text-[#8EE0B4]
                    "
                  />

                  <p
                    className="
                      text-[13px]
                      text-white/60
                    "
                  >
                    Jakarta, Indonesia
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div
          className="
            flex flex-col
            gap-4

            pt-6

            text-[12px]

            text-white/45

            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >

          <p>
            © 2026 Al Wihdah Group.
            All rights reserved.
          </p>

          <a
            href="https://ditelaga.digital"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2

              transition

              hover:text-white
            "
          >

            Design by

            <span
              className="
                font-bold
                text-[#8EE0B4]
              "
            >
              Ditelaga Creative Digital
            </span>

          </a>

        </div>

      </div>

    </footer>
  );
}

/* =========================================================
   FOOTER LINK
========================================================= */

function FooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {

  return (

    <Link
      href={href}
      className="
        text-[13px]

        text-white/60

        transition

        hover:text-white
      "
    >
      {label}
    </Link>
  );
}
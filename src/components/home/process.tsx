export default function Process() {

  const steps = [
    {
      number: "01",
      title: "Register",
      desc:
        "Buat akun kandidat untuk memulai proses recruitment luar negeri.",
    },
    {
      number: "02",
      title: "Complete Profile",
      desc:
        "Lengkapi data personal, dokumen, dan pengalaman kerja.",
    },
    {
      number: "03",
      title: "Apply Jobs",
      desc:
        "Lamar lowongan resmi sesuai negara dan posisi pilihan.",
    },
    {
      number: "04",
      title: "Interview",
      desc:
        "Ikuti proses interview dan validasi dari perusahaan.",
    },
  ];

  return (

    <section
      className="
        overflow-hidden
        bg-[#F7FAF8]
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
            gap-4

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
              Process
            </p>

            <h2
              className="
                mt-3

                text-[40px]
                font-black

                leading-[0.9]

                tracking-[-0.08em]

                text-slate-900

                lg:text-[72px]
              "
            >

              Simple
              <br />

              Recruitment
              <br />

              Process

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

            Platform recruitment modern dengan
            proses cepat, aman, transparan,
            dan terintegrasi digital.

          </p>

        </div>

        {/* STEPS */}
        <div
          className="
            relative
            mt-10

            grid gap-4

            md:grid-cols-2
            lg:grid-cols-4
          "
        >

          {steps.map((item) => (

            <div
              key={item.number}
              className="
                group
                relative

                overflow-hidden

                rounded-[32px]

                border border-white/60

                bg-white/90

                p-5

                shadow-[0_10px_40px_rgba(15,23,42,0.05)]

                backdrop-blur-xl

                transition

                hover:-translate-y-1
              "
            >

              {/* glow */}
              <div
                className="
                  absolute
                  -right-8 -top-8

                  h-24 w-24
                  rounded-full

                  bg-[#005F56]/5

                  blur-3xl
                "
              />

              {/* NUMBER */}
              <div
                className="
                  relative

                  flex h-12 w-12
                  items-center justify-center

                  rounded-2xl

                  bg-[#005F56]
                  text-sm
                  font-black
                  text-white

                  shadow-lg
                "
              >
                {item.number}
              </div>

              {/* CONTENT */}
              <div className="relative mt-8">

                <p
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.22em]
                    text-[#35C979]
                  "
                >
                  Step
                </p>

                <h3
                  className="
                    mt-3

                    text-[26px]
                    font-black

                    leading-[1]

                    tracking-[-0.06em]

                    text-slate-900
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-4

                    text-[13px]
                    leading-7

                    text-slate-500
                  "
                >
                  {item.desc}
                </p>

              </div>

              {/* line */}
              <div
                className="
                  absolute
                  bottom-0 left-0

                  h-1 w-0

                  bg-[#35C979]

                  transition-all
                  duration-300

                  group-hover:w-full
                "
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
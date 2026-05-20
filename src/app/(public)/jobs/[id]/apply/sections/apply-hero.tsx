// src/app/(public)/jobs/[id]/apply/sections/apply-hero.tsx

type Props = {
  job: any;
};

export default function ApplyHero({
  job,
}: Props) {

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#005F56]
      "
    >

      <div
        className="
          absolute
          inset-0
          opacity-20
        "
        style={{
          background:
            "radial-gradient(circle at top right, #35C979 0%, transparent 45%)",
        }}
      />

      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-4
          py-10
          lg:px-8
          lg:py-16
        "
      >

        <p
          className="
            text-[11px]
            font-black
            uppercase
            tracking-[0.3em]
            text-[#7DD3C0]
          "
        >
          Apply Job
        </p>

        <h1
          className="
            mt-4
            max-w-3xl
            text-5xl
            font-black
            leading-[0.92]
            tracking-[-0.08em]
            text-white
            lg:text-7xl
          "
        >
          {job.title}
        </h1>

        <div className="mt-5 flex flex-wrap gap-3">

          <Tag>
            📍 {job.city},{" "}
            {job.country?.label}
          </Tag>

          <Tag>
            💼 {job.job_type}
          </Tag>

          {job.quota && (

            <Tag>
              👥 {job.quota} Slots
            </Tag>

          )}

        </div>

      </div>

    </section>
  );
}

function Tag({
  children,
}: any) {

  return (
    <div
      className="
        rounded-full
        border
        border-white/10
        bg-white/10
        px-4
        py-2.5
        text-sm
        font-bold
        text-white
        backdrop-blur
      "
    >
      {children}
    </div>
  );
}
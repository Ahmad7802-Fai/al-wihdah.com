import Link from "next/link";

type Props = {
  item: any;
};

export default function JobCard({
  item,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | SALARY
  |--------------------------------------------------------------------------
  */

  const salary =
    item.salary_range?.to > 0
      ? `${item.salary_range.from?.toLocaleString()} - ${item.salary_range.to?.toLocaleString()}`
      : item.salary_range?.from?.toLocaleString();

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-[#DDEFE3]
        bg-white
        p-5
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#8EE0B4]
        hover:shadow-[0_18px_50px_rgba(0,95,86,0.08)]
        lg:p-6
      "
    >

      {/* GLOW */}
      <div
        className="
          absolute
          right-[-40px]
          top-[-40px]
          h-[120px]
          w-[120px]
          rounded-full
          bg-[#35C979]/10
          blur-3xl
        "
      />

      {/* TOP */}
      <div
        className="
          relative
          z-10
          flex
          items-start
          justify-between
          gap-4
        "
      >

        {/* LEFT */}
        <div className="min-w-0">

          <p
            className="
              truncate
              text-[10px]
              font-black
              uppercase
              tracking-[0.18em]
              text-[#94A3B8]
            "
          >
            {item.company_name}
          </p>

          <h3
            className="
              mt-3
              line-clamp-2
              text-[28px]
              font-black
              leading-[1]
              tracking-[-0.06em]
              text-[#0F172A]
            "
          >
            {item.title}
          </h3>

        </div>

        {/* TYPE */}
        <div
          className="
            shrink-0
            rounded-full
            bg-[#ECF8F1]
            px-3
            py-2
            text-[10px]
            font-black
            uppercase
            tracking-[0.12em]
            text-[#0B8F55]
          "
        >
          {item.job_type}
        </div>

      </div>

      {/* META */}
      <div className="relative z-10 mt-5 flex flex-wrap gap-2">

        <MetaPill>
          📍 {item.location}
        </MetaPill>

        {item.quota && (

          <MetaPill>
            👥 {item.quota} Slots
          </MetaPill>
        )}

        {item.is_featured && (

          <MetaPill>
            ⭐ Featured
          </MetaPill>
        )}

      </div>

      {/* DESCRIPTION */}
      <p
        className="
          relative
          z-10
          mt-5
          line-clamp-2
          text-[13px]
          leading-6
          text-[#64748B]
        "
      >
        Lowongan resmi luar negeri
        dengan sistem rekrutmen aman,
        profesional, dan transparan.
      </p>

      {/* SALARY */}
      <div
        className="
          relative
          z-10
          mt-6
          rounded-[22px]
          border
          border-[#EEF4F0]
          bg-[#F8FBF9]
          p-4
        "
      >

        <p
          className="
            text-[10px]
            font-black
            uppercase
            tracking-[0.16em]
            text-[#94A3B8]
          "
        >
          Salary Range
        </p>

        <div className="mt-2 flex items-end gap-1">

          <span
            className="
              text-[20px]
              font-black
              leading-none
              tracking-[-0.04em]
              text-[#005F56]
            "
          >
            SAR
          </span>

          <span
            className="
              text-[30px]
              font-black
              leading-none
              tracking-[-0.08em]
              text-[#0F172A]
            "
          >
            {salary}
          </span>

        </div>

      </div>

      {/* FOOTER */}
      <div
        className="
          relative
          z-10
          mt-6
          flex
          items-center
          justify-between
          border-t
          border-[#EEF4F0]
          pt-5
        "
      >

        {/* LEFT */}
        <div>

          <p
            className="
              text-[11px]
              font-medium
              text-[#64748B]
            "
          >
            International placement
          </p>

        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">

          <Link
            href={`/jobs/${item.id}`}
            className="
              inline-flex
              h-[40px]
              items-center
              rounded-full
              border
              border-[#DDEFE3]
              px-4
              text-[11px]
              font-black
              text-[#005F56]
              transition
              hover:border-[#35C979]
            "
          >
            Detail
          </Link>

          <Link
            href={`/jobs/${item.id}/apply`}
            className="
              inline-flex
              h-[40px]
              items-center
              rounded-full
              bg-[#005F56]
              px-5
              text-[11px]
              font-black
              text-white
              transition
              hover:bg-[#014737]
            "
          >
            Apply
          </Link>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   META PILL
========================================================= */

function MetaPill({
  children,
}: any) {

  return (
    <div
      className="
        inline-flex
        items-center
        rounded-full
        bg-[#F4FAF5]
        px-3
        py-1.5
        text-[11px]
        font-semibold
        text-[#005F56]
      "
    >
      {children}
    </div>
  );
}
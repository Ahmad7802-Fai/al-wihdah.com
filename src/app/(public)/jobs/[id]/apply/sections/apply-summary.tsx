// src/app/(public)/jobs/[id]/apply/sections/apply-summary.tsx

type Props = {
  job: any;
};

export default function ApplySummary({
  job,
}: Props) {

  return (

    <aside
      className="
        overflow-hidden
        rounded-3xl
        border border-[#DDEFE3]
        bg-white
      "
    >

      {/* HEADER */}
      <div
        className="
          border-b border-[#EEF4F0]
          p-5
        "
      >

        <p
          className="
            text-[9px]
            font-black
            uppercase
            tracking-[0.22em]
            text-slate-400
          "
        >
          Job Summary
        </p>

        <h2
          className="
            mt-2
            text-2xl
            font-black
            leading-tight
            tracking-[-0.06em]
            text-slate-900
          "
        >
          {job?.title}
        </h2>

        <p
          className="
            mt-2
            text-sm
            text-slate-500
          "
        >
          {job?.company_name}
        </p>

      </div>

      {/* BODY */}
      <div className="space-y-4 p-5">

        <Item
          label="Country"
          value={
            job?.country?.label ||
            job?.country?.name
          }
        />

        <Item
          label="Salary"
          value={
            job?.salary_from
              ? `${job?.currency || ""} ${job?.salary_from} - ${job?.salary_to}`
              : "-"
          }
        />

        <Item
          label="Contract"
          value={
            job?.contract_duration_months
              ? `${job.contract_duration_months} Months`
              : "-"
          }
        />

        <Item
          label="Working Hours"
          value={
            job?.working_hours
              ? `${job.working_hours} Hours`
              : "-"
          }
        />

        <Item
          label="Working Days"
          value={
            job?.working_days
              ? `${job.working_days} Days`
              : "-"
          }
        />

      </div>

    </aside>
  );
}

/*
|--------------------------------------------------------------------------
| ITEM
|--------------------------------------------------------------------------
*/

function Item({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {

  return (

    <div className="flex items-start justify-between gap-4">

      <p
        className="
          text-[11px]
          font-medium
          text-slate-400
        "
      >
        {label}
      </p>

      <p
        className="
          max-w-[180px]
          text-right
          text-sm
          font-bold
          leading-snug
          text-slate-900
        "
      >
        {value || "-"}
      </p>

    </div>
  );
}
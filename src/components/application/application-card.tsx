import Link from "next/link";

import ApplicationStatusBadge from "./application-status-badge";

type Props = {
  item: any;
};

export default function ApplicationCard({
  item,
}: Props) {

  const job =
    item.job || {};

  return (
    <div
      className="
        rounded-[28px]
        border
        border-[#DDEFE3]
        bg-white
        p-6
      "
    >

      {/* TOP */}
      <div className="flex items-start justify-between gap-4">

        <div>

          <p
            className="
              text-[10px]
              font-black
              uppercase
              tracking-[0.18em]
              text-[#94A3B8]
            "
          >
            {job.company_name}
          </p>

          <h3
            className="
              mt-2
              text-[22px]
              font-black
              tracking-[-0.05em]
              text-[#0F172A]
            "
          >
            {job.title}
          </h3>

        </div>

        <ApplicationStatusBadge
          status={item.status}
        />

      </div>

      {/* META */}
      <div className="mt-5 space-y-2">

        <p className="text-sm text-slate-500">
          📍
          {" "}
          {job.city}
        </p>

        <p className="text-sm text-slate-500">
          💼
          {" "}
          {job.job_type}
        </p>

        <p className="text-sm text-slate-500">
          Applied:
          {" "}
          {item.created_at}
        </p>

      </div>

      {/* ACTION */}
      <div className="mt-6">

        <Link
          href={`/jobs/${job.id}`}
          className="
            inline-flex
            h-10
            items-center
            justify-center
            rounded-xl
            bg-[#005F56]
            px-4
            text-sm
            font-semibold
            text-white
          "
        >
          View Job
        </Link>

      </div>

    </div>
  );
}

// import ApplicationStatus from "./application-status";

// export default function ApplicationCard({
//   item,
// }: any) {

//   return (
//     <div className="rounded-[24px] border border-[#DDEFE3] bg-white p-5">

//       <div className="flex items-start justify-between gap-4">

//         <div>

//           <p className="text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
//             Application
//           </p>

//           <h3 className="mt-2 text-[22px] font-black tracking-[-0.05em] text-[#0F172A]">
//             {item.job?.title}
//           </h3>

//           <p className="mt-2 text-[13px] text-[#64748B]">
//             {item.job?.company_name}
//           </p>

//         </div>

//         <ApplicationStatus
//           status={item.status}
//         />

//       </div>

//     </div>
//   );
// }
"use client";

import { useRouter } from "next/navigation";

import ApplyHero from "./sections/apply-hero";
import ApplyChecklist from "./sections/apply-checklist";
import ApplyDocuments from "./sections/apply-documents";
import ApplySummary from "./sections/apply-summary";
import ApplySubmit from "./sections/apply-submit";

import {
  useJobApply,
} from "@/hooks/use-job-apply";

type Props = {
  job: any;
};

export default function ApplyClient({
  job,
}: Props) {

  const router =
    useRouter();

  const {
    status,
    apply,
    applying,
    loading,
  } = useJobApply(
    job.id
  );

  /*
  |--------------------------------------------------------------------------
  | APPLY
  |--------------------------------------------------------------------------
  */

  async function handleApply() {

    const result =
      await apply();

    if (result?.success) {

      router.push(
        "/dashboard/applications"
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loading) {

    return (

      <section className="min-h-screen bg-[#F7FAF8]">

        <ApplyHero job={job} />

        <div
          className="
            mx-auto
            grid
            max-w-7xl
            gap-4
            px-4
            py-5
            lg:grid-cols-[320px_minmax(0,1fr)]
            lg:px-8
          "
        >

          <div
            className="
              h-[420px]
              animate-pulse
              rounded-3xl
              border border-[#E2EFE8]
              bg-white
            "
          />

          <div className="space-y-4">

            <div
              className="
                h-[180px]
                animate-pulse
                rounded-3xl
                border border-[#E2EFE8]
                bg-white
              "
            />

            <div
              className="
                h-[180px]
                animate-pulse
                rounded-3xl
                border border-[#E2EFE8]
                bg-white
              "
            />

          </div>

        </div>

      </section>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (

    <section className="min-h-screen bg-[#F7FAF8]">

      <ApplyHero
        job={job}
      />

      <div
        className="
          mx-auto
          grid
          max-w-7xl
          gap-4
          px-4
          py-5
          lg:grid-cols-[320px_minmax(0,1fr)]
          lg:px-8
        "
      >

        {/* SIDEBAR */}
        <div className="lg:sticky lg:top-24 lg:h-fit">

          <ApplySummary
            job={job}
          />

        </div>

        {/* MAIN */}
        <div className="space-y-4">

          <ApplyChecklist
            requirements={
              status?.requirements || []
            }
          />

          <ApplyDocuments
            requirements={
              status?.requirements || []
            }
          />

          <ApplySubmit
            canApply={
              status?.can_apply
            }
            applying={
              applying
            }
            message={
              status?.message
            }
            onApply={
              handleApply
            }
          />

        </div>

      </div>

    </section>
  );
}
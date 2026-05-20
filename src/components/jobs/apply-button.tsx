"use client";

import { useRouter } from "next/navigation";

import {
  useJobApply,
} from "@/hooks/use-job-apply";

type Props = {
  jobId: number;
};

export default function ApplyButton({
  jobId,
}: Props) {

  const router =
    useRouter();

  const {
    apply,
    applying,
    status,
  } = useJobApply(
    jobId
  );

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const applied =
    status?.code ===
    "ALREADY_APPLIED";

  const disabled =
    applying ||
    applied ||
    !status?.can_apply;

  /*
  |--------------------------------------------------------------------------
  | APPLY
  |--------------------------------------------------------------------------
  */

  async function handleApply() {

    if (disabled) {
      return;
    }

    const result =
      await apply();

    if (!result?.success) {

      alert(
        result?.message ||
        "Apply failed"
      );

      return;
    }

    router.refresh();
  }

  /*
  |--------------------------------------------------------------------------
  | LABEL
  |--------------------------------------------------------------------------
  */

  function label() {

    if (applying) {
      return "Applying...";
    }

    if (applied) {
      return "Applied";
    }

    if (!status?.can_apply) {
      return "Requirements Needed";
    }

    return "Apply Now";
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (

    <button
      type="button"
      disabled={disabled}
      onClick={handleApply}
      className={`
        inline-flex
        h-11
        items-center
        justify-center
        rounded-2xl
        px-5
        text-sm
        font-bold
        transition

        ${
          disabled

            ? `
              cursor-not-allowed
              bg-slate-200
              text-slate-500
            `

            : `
              bg-[#005F56]
              text-white
              hover:bg-[#014737]
            `
        }
      `}
    >

      {label()}

    </button>
  );
}
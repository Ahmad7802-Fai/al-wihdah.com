"use client";

import Link from "next/link";

import {
  useRouter,
} from "next/navigation";

type Props = {
  jobId: number;
};

export default function ApplyButton({
  jobId,
}: Props) {

  const router =
    useRouter();

  function handleApply(
    e: React.MouseEvent
  ) {

    e.preventDefault();

    /*
    |--------------------------------------------------------------------------
    | GET TOKEN FROM ZUSTAND STORAGE
    |--------------------------------------------------------------------------
    */

    const raw =
      localStorage.getItem(
        "alwihdah-auth"
      );

    let token = null;

    if (raw) {

      try {

        const parsed =
          JSON.parse(raw);

        token =
          parsed?.state?.token;

      } catch (error) {

        token = null;
      }
    }

    /*
    |--------------------------------------------------------------------------
    | NOT LOGIN
    |--------------------------------------------------------------------------
    */

    if (!token) {

      router.push(
        `/login?redirect=/jobs/${jobId}/apply`
      );

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | LOGIN
    |--------------------------------------------------------------------------
    */

    router.push(
      `/jobs/${jobId}/apply`
    );
  }

  return (

    <Link
      href={`/jobs/${jobId}/apply`}
      onClick={handleApply}
      className="
        group
        relative
        inline-flex
        h-14
        w-full
        items-center
        justify-center
        overflow-hidden
        rounded-2xl
        bg-white
        px-6
        text-sm
        font-black
        tracking-[0.02em]
        text-[#005F56]
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:shadow-[0_18px_40px_rgba(255,255,255,0.18)]
        active:scale-[0.99]
      "
    >

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-white
          via-[#ECFDF5]
          to-white
          opacity-0
          transition
          duration-300
          group-hover:opacity-100
        "
      />

      <div
        className="
          relative
          z-10
          flex
          items-center
          gap-3
        "
      >

        <div
          className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-[#005F56]
            text-white
          "
        >
          ✈
        </div>

        <span className="text-[15px]">
          Apply for this Job
        </span>

      </div>

    </Link>
  );
}
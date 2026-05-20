import Link from "next/link";

type Props = {
  canApply?: boolean;

  applying?: boolean;

  message?: string;

  onApply?: () => void;
};

export default function ApplySubmit({
  canApply,
  applying,
  message,
  onApply,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | STATUS STYLE
  |--------------------------------------------------------------------------
  */

  const success =
    canApply === true;

  return (
    <div
      className="
        overflow-hidden
        rounded-[32px]
        border
        border-[#DDEFE3]
        bg-white
      "
    >

      {/* TOP */}
      <div
        className="
          border-b
          border-[#EEF4F0]
          px-6
          py-5
          lg:px-8
        "
      >

        <div
          className="
            flex
            flex-col
            gap-4
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >

          {/* LEFT */}
          <div>

            <p
              className="
                text-[11px]
                font-black
                uppercase
                tracking-[0.24em]
                text-[#94A3B8]
              "
            >
              Application Status
            </p>

            <h3
              className="
                mt-2
                text-[30px]
                font-black
                tracking-[-0.06em]
                text-[#0F172A]
                lg:text-[36px]
              "
            >
              {message || "Checking requirements"}
            </h3>

            <p
              className="
                mt-2
                max-w-xl
                text-sm
                leading-7
                text-slate-500
              "
            >

              {success
                ? "Your profile and documents are verified. You can continue applying for this overseas job."
                : "Some required documents are missing or still waiting for verification."}

            </p>

          </div>

          {/* STATUS BADGE */}
          <div
            className={`
              inline-flex
              h-12
              items-center
              justify-center
              rounded-full
              px-5
              text-xs
              font-black
              uppercase
              tracking-[0.18em]
              ${
                success
                  ? "bg-[#DCFCE7] text-[#15803D]"
                  : "bg-[#FEF2F2] text-[#DC2626]"
              }
            `}
          >

            {success
              ? "READY TO APPLY"
              : "INCOMPLETE"}

          </div>

        </div>

      </div>

      {/* ACTION */}
      <div
        className="
          flex
          flex-col
          gap-4
          px-6
          py-6
          lg:flex-row
          lg:items-center
          lg:justify-between
          lg:px-8
        "
      >

        {/* HELP */}
        <div className="flex flex-wrap gap-3">

          {!canApply && (

            <Link
              href="/dashboard/documents"
              className="
                inline-flex
                h-12
                items-center
                justify-center
                rounded-2xl
                border
                border-[#005F56]
                px-5
                text-sm
                font-black
                text-[#005F56]
                transition
                hover:bg-[#005F56]
                hover:text-white
              "
            >
              Complete Documents
            </Link>

          )}

          <Link
            href="/dashboard/profile"
            className="
              inline-flex
              h-12
              items-center
              justify-center
              rounded-2xl
              border
              border-[#DDEFE3]
              px-5
              text-sm
              font-black
              text-slate-600
              transition
              hover:border-[#005F56]
              hover:text-[#005F56]
            "
          >
            Update Profile
          </Link>

        </div>

        {/* APPLY BUTTON */}
        <button
          type="button"
          disabled={
            !canApply ||
            applying
          }
          onClick={onApply}
          className={`
            inline-flex
            h-14
            min-w-[220px]
            items-center
            justify-center
            gap-3
            rounded-2xl
            px-8
            text-sm
            font-black
            transition-all
            duration-200
            ${
              canApply
                ? `
                  bg-[#005F56]
                  text-white
                  shadow-[0_20px_40px_rgba(0,95,86,0.18)]
                  hover:-translate-y-[1px]
                  hover:bg-[#014737]
                `
                : `
                  cursor-not-allowed
                  bg-slate-200
                  text-slate-400
                `
            }
          `}
        >

          {applying ? (

            <>
              <span
                className="
                  h-4
                  w-4
                  animate-spin
                  rounded-full
                  border-2
                  border-white/40
                  border-t-white
                "
              />

              <span>
                Submitting...
              </span>
            </>

          ) : (

            <>
              <span>
                Apply Now
              </span>

              <span>
                →
              </span>
            </>

          )}

        </button>

      </div>

    </div>
  );
}
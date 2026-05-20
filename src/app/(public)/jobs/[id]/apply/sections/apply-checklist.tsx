type Props = {
  requirements?: any[];
};

export default function ApplyChecklist({
  requirements = [],
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (!requirements.length) {

    return (

      <div
        className="
          rounded-[32px]
          border
          border-[#DDEFE3]
          bg-white
          p-7
        "
      >

        <div className="space-y-4">

          {[1, 2, 3].map((item) => (

            <div
              key={item}
              className="
                h-[88px]
                animate-pulse
                rounded-[24px]
                bg-[#F4F7F5]
              "
            />

          ))}

        </div>

      </div>
    );
  }

  return (

    <div
      className="
        rounded-[32px]
        border
        border-[#DDEFE3]
        bg-white
        p-7
      "
    >

      {/* HEADER */}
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
          Verification
        </p>

        <h2
          className="
            mt-2
            text-[42px]
            font-black
            tracking-[-0.06em]
            text-[#0F172A]
          "
        >
          Document Checklist
        </h2>

      </div>

      {/* LIST */}
      <div className="mt-8 space-y-4">

        {requirements.map((item) => {

          const success =
            item.uploaded &&
            item.verified;

          return (

            <div
              key={item.type}
              className="
                flex
                items-center
                justify-between
                rounded-[24px]
                border
                border-[#E2EFE8]
                bg-[#F8FBF9]
                p-5
              "
            >

              <div>

                <h3
                  className="
                    text-[16px]
                    font-black
                    text-[#0F172A]
                  "
                >
                  {item.label}
                </h3>

                <p
                  className="
                    mt-1
                    text-sm
                    text-slate-500
                  "
                >

                  {!item.uploaded &&
                    "Document not uploaded"}

                  {item.uploaded &&
                    !item.verified &&
                    "Waiting admin verification"}

                  {success &&
                    "Verified successfully"}

                </p>

              </div>

              <div
                className={`
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  text-lg
                  font-black
                  ${
                    success
                      ? "bg-[#DCFCE7] text-[#15803D]"
                      : item.uploaded
                      ? "bg-[#FEF3C7] text-[#D97706]"
                      : "bg-[#FEE2E2] text-[#DC2626]"
                  }
                `}
              >

                {success
                  ? "✓"
                  : item.uploaded
                  ? "!"
                  : "×"}

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}
type Requirement = {
  type: string;
  label: string;
  uploaded: boolean;
  verified: boolean;
};

type Props = {
  requirements: Requirement[];
};

export default function ApplyDocuments({
  requirements,
}: Props) {

  return (

    <section
      className="
        rounded-3xl
        border border-[#DDEFE3]
        bg-white
        p-5
      "
    >

      {/* HEADER */}
      <div>

        <p
          className="
            text-[9px]
            font-black
            uppercase
            tracking-[0.22em]
            text-slate-400
          "
        >
          Required Files
        </p>

        <h3
          className="
            mt-2
            text-2xl
            font-black
            tracking-[-0.05em]
            text-slate-900
          "
        >
          Documents
        </h3>

      </div>

      {/* LIST */}
      <div className="mt-5 flex flex-wrap gap-2">

        {requirements.map((item) => (

          <div
            key={item.type}
            className={`
              flex items-center gap-2
              rounded-full
              border
              px-3 py-2
              text-xs
              font-bold

              ${
                item.uploaded && item.verified

                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"

                  : item.uploaded

                  ? "border-amber-200 bg-amber-50 text-amber-700"

                  : "border-slate-200 bg-slate-50 text-slate-500"
              }
            `}
          >

            <span>

              {
                item.uploaded && item.verified

                  ? "✔"

                  : item.uploaded

                  ? "●"

                  : "○"
              }

            </span>

            {item.label}

          </div>

        ))}

      </div>

    </section>
  );
}
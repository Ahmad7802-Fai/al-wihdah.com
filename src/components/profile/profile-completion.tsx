type Props = {
  percent: number;
};

export default function ProfileCompletion({
  percent,
}: Props) {

  return (
    <div className="mb-6 rounded-3xl border border-[#DDEFE3] bg-white p-6">

      <div className="flex items-center justify-between gap-4">

        <div>

          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Completion
          </p>

          <h3 className="mt-1 text-3xl font-black tracking-[-0.05em] text-slate-900">
            {percent}%
          </h3>

        </div>

        <div className="h-3 w-44 overflow-hidden rounded-full bg-slate-200">

          <div
            style={{
              width: `${percent}%`,
            }}
            className="h-full rounded-full bg-[#005F56]"
          />

        </div>

      </div>

    </div>
  );
}
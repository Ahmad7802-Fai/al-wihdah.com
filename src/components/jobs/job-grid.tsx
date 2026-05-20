import JobCard from "./job-card";

type Props = {
  items?: any[];
};

export default function JobGrid({
  items = [],
}: Props) {

  if (!items.length) {

    return (
      <div
        className="
          rounded-3xl
          border
          border-dashed
          border-slate-300
          bg-white
          p-14
          text-center
        "
      >

        <p className="text-sm text-slate-500">
          No jobs available
        </p>

      </div>
    );
  }

  return (
    <div
      className="
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-3
      "
    >

      {items.map((item) => (

        <JobCard
          key={item.id}
          item={item}
        />

      ))}

    </div>
  );
}
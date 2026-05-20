import ApplicationCard from "./application-card";

type Props = {
  items?: any[];
};

export default function ApplicationGrid({
  items = [],
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | EMPTY
  |--------------------------------------------------------------------------
  */

  if (!items.length) {

    return (
      <div
        className="
          rounded-[28px]
          border
          border-dashed
          border-[#DDEFE3]
          bg-white
          p-10
          text-center
        "
      >

        <p className="text-sm text-slate-500">
          No applications yet
        </p>

      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | GRID
  |--------------------------------------------------------------------------
  */

  return (
    <div className="grid gap-5 lg:grid-cols-2">

      {items.map((item) => (

        <ApplicationCard
          key={item.id}
          item={item}
        />

      ))}

    </div>
  );
}

// import ApplicationCard from "./application-card";

// export default function ApplicationGrid({
//   items,
// }: any) {

//   return (
//     <div className="grid gap-4 lg:grid-cols-2">

//       {items.map((item: any) => (

//         <ApplicationCard
//           key={item.id}
//           item={item}
//         />

//       ))}

//     </div>
//   );
// }
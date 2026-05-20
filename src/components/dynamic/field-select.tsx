type Option = {
  label: string;
  value: string;
};

type Props = {
  field: {
    name: string;

    label: string;

    placeholder?: string;

    required?: boolean;

    disabled?: boolean;

    options?: Option[];
  };

  value?: string;

  error?: string;

  onChange: (
    name: string,
    value: string
  ) => void;
};

export default function FieldSelect({
  field,
  value = "",
  error,
  onChange,
}: Props) {
  return (
    <div className="space-y-1">
      {/* LABEL */}
      <label
        className="
          block
          text-xs
          font-semibold
          text-[#334155]
        "
      >
        {field.label}

        {field.required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      {/* SELECT */}
      <select
        value={value}
        disabled={field.disabled}
        onChange={(e) =>
          onChange(
            field.name,
            e.target.value
          )
        }
        className={`
          h-10
          w-full
          rounded-lg
          border
          bg-white
          px-3
          text-sm
          text-[#0F172A]
          outline-none
          transition
          focus:border-[#005F56]
          disabled:cursor-not-allowed
          disabled:opacity-60
          ${
            error
              ? "border-red-500"
              : "border-[#DDE3EA]"
          }
        `}
      >
        <option value="">
          {field.placeholder ||
            "Select option"}
        </option>

        {field.options?.map(
          (item) => (
            <option
              key={item.value}
              value={item.value}
            >
              {item.label}
            </option>
          )
        )}
      </select>

      {/* ERROR */}
      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

// type Props = {
//   field: any;
//   value: any;
//   error?: string;
//   onChange: (
//     name: string,
//     value: any
//   ) => void;
// };

// export default function FieldSelect({
//   field,
//   value,
//   error,
//   onChange,
// }: Props) {

//   return (
//     <div>

//       <label className="mb-2 block text-[11px] font-black uppercase tracking-[0.14em] text-[#0F172A]">
//         {field.label}
//       </label>

//       <select
//         value={value || ""}
//         onChange={(e) =>
//           onChange(
//             field.name,
//             e.target.value
//           )
//         }
//         className="h-[56px] w-full rounded-[18px] border border-[#DDEFE3] bg-white px-5 text-[14px] outline-none"
//       >

//         <option value="">
//           Select
//         </option>

//         {field.options?.map(
//           (item: any) => (

//             <option
//               key={item.value}
//               value={item.value}
//             >
//               {item.label}
//             </option>

//           )
//         )}

//       </select>

//       {error && (
//         <p className="mt-2 text-[12px] text-red-500">
//           {error}
//         </p>
//       )}

//     </div>
//   );
// }
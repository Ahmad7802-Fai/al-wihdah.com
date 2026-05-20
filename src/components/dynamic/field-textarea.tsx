"use client";

type Props = {
  field: {
    name: string;

    label: string;

    placeholder?: string;

    required?: boolean;

    disabled?: boolean;

    rows?: number;
  };

  value?: string;

  error?: string;

  onChange: (
    name: string,
    value: string
  ) => void;
};

export default function FieldTextarea({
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

      {/* TEXTAREA */}
      <textarea
        rows={field.rows || 3}
        value={value}
        placeholder={field.placeholder}
        disabled={field.disabled}
        onChange={(e) =>
          onChange(
            field.name,
            e.target.value
          )
        }
        className={`
          min-h-[96px]
          w-full
          resize-none
          rounded-lg
          border
          bg-white
          px-3
          py-2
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
      />

      {/* ERROR */}
      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

// "use client";

// type Props = {
//   field: any;
//   value: any;
//   onChange: (
//     name: string,
//     value: any
//   ) => void;
// };

// export default function FieldTextarea({
//   field,
//   value,
//   onChange,
// }: Props) {

//   return (
//     <div>

//       <label className="mb-3 block text-[11px] font-black uppercase tracking-[0.22em] text-[#0F172A]">

//         {field.label}

//       </label>

//       <textarea
//         value={value || ""}
//         onChange={(e) =>
//           onChange(
//             field.name,
//             e.target.value
//           )
//         }
//         rows={4}
//         className="
//           w-full
//           resize-none
//           rounded-[22px]
//           border
//           border-[#DDEFE3]
//           bg-white
//           px-5
//           py-4
//           text-[14px]
//           text-[#0F172A]
//           outline-none
//           transition
//           focus:border-[#005F56]
//         "
//       />

//     </div>
//   );
// }
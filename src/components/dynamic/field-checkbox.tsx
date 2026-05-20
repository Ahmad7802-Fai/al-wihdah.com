type Props = {
  field: {
    name: string;

    label: string;

    disabled?: boolean;
  };

  value?: boolean;

  onChange: (
    name: string,
    value: boolean
  ) => void;
};

export default function FieldCheckbox({
  field,
  value = false,
  onChange,
}: Props) {
  return (
    <label
      className="
        flex
        h-10
        items-center
        gap-2
        rounded-lg
        border
        border-[#DDE3EA]
        bg-white
        px-3
        transition
        hover:border-[#005F56]
      "
    >
      <input
        type="checkbox"
        checked={value}
        disabled={field.disabled}
        onChange={(e) =>
          onChange(
            field.name,
            e.target.checked
          )
        }
        className="
          h-4
          w-4
          cursor-pointer
        "
      />

      <span
        className="
          text-sm
          font-medium
          text-[#0F172A]
        "
      >
        {field.label}
      </span>
    </label>
  );
}

// type Props = {
//   field: any;
//   value: boolean;
//   onChange: (
//     name: string,
//     value: any
//   ) => void;
// };

// export default function FieldCheckbox({
//   field,
//   value,
//   onChange,
// }: Props) {

//   return (
//     <label className="flex h-[56px] items-center gap-3 rounded-[18px] border border-[#DDEFE3] bg-white px-5">

//       <input
//         type="checkbox"
//         checked={value || false}
//         onChange={(e) =>
//           onChange(
//             field.name,
//             e.target.checked
//           )
//         }
//       />

//       <span className="text-[13px] font-black text-[#0F172A]">
//         {field.label}
//       </span>

//     </label>
//   );
// }
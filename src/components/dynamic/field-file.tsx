"use client";

type Props = {
  field: {
    name: string;

    label: string;

    required?: boolean;

    disabled?: boolean;

    accept?: string;

    multiple?: boolean;
  };

  error?: string;

  onChange: (
    name: string,
    value: File | File[] | null
  ) => void;
};

export default function FieldFile({
  field,
  error,
  onChange,
}: Props) {

  return (
    <div className="space-y-2">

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

      {/* INPUT WRAPPER */}
      <label
        className={`
          flex
          h-12
          cursor-pointer
          items-center
          justify-between
          rounded-xl
          border
          bg-white
          px-4
          transition
          hover:border-[#005F56]
          ${
            error
              ? "border-red-500"
              : "border-[#DDE3EA]"
          }
        `}
      >

        {/* LEFT */}
        <div className="flex items-center gap-3">

          <div
            className="
              inline-flex
              h-8
              items-center
              justify-center
              rounded-lg
              bg-[#005F56]
              px-3
              text-xs
              font-semibold
              text-white
            "
          >
            Choose File
          </div>

          <span
            className="
              max-w-[180px]
              truncate
              text-sm
              text-slate-500
            "
            id={`${field.name}-filename`}
          >
            No file selected
          </span>

        </div>

        {/* HIDDEN INPUT */}
        <input
          type="file"
          accept={field.accept}
          multiple={field.multiple}
          disabled={field.disabled}
          className="hidden"
          onChange={(e) => {

            const files =
              e.target.files;

            const label =
              document.getElementById(
                `${field.name}-filename`
              );

            if (!files?.length) {

              if (label) {
                label.textContent =
                  "No file selected";
              }

              onChange(
                field.name,
                null
              );

              return;
            }

            /*
            |--------------------------------------------------------------------------
            | LABEL
            |--------------------------------------------------------------------------
            */

            if (label) {

              label.textContent =
                field.multiple
                  ? `${files.length} files selected`
                  : files[0].name;
            }

            /*
            |--------------------------------------------------------------------------
            | VALUE
            |--------------------------------------------------------------------------
            */

            onChange(

              field.name,

              field.multiple
                ? Array.from(files)
                : files[0]
            );
          }}
        />

      </label>

      {/* ERROR */}
      {error && (

        <p className="text-xs text-red-500">
          {error}
        </p>

      )}

    </div>
  );
}
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import DynamicField from "./dynamic-field";

/* =========================================================
   TYPES
========================================================= */

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "date"
  | "textarea"
  | "select"
  | "checkbox"
  | "file";

export interface FieldOption {
  label: string;
  value: string;
}

export interface DynamicFieldItem {
  name: string;

  label: string;

  type: FieldType;

  tab?: string;

  placeholder?: string;

  required?: boolean;

  disabled?: boolean;

  hidden?: boolean;

  default?: any;

  col_span?: number;

  rows?: number;

  accept?: string;

  multiple?: boolean;

  options?: FieldOption[];
}

export type FormValues =
  Record<string, any>;

type SubmitResult = {
  success?: boolean;

  message?: string;

  errors?: Record<
    string,
    string
  >;
};

type Props = {
  fields: DynamicFieldItem[];

  values?: FormValues;

  loading?: boolean;

  submitLabel?: string;

  onSubmit: (
    values: FormValues
  ) => Promise<
    SubmitResult | void
  >;
};

/* =========================================================
   COMPONENT
========================================================= */

export default function DynamicForm({
  fields = [],
  values = {},
  loading = false,
  submitLabel = "Save",
  onSubmit,
}: Props) {
  /*
  |--------------------------------------------------------------------------
  | INITIAL VALUES
  |--------------------------------------------------------------------------
  */

  const initialValues =
    useMemo(() => {
      return fields.reduce(
        (acc, field) => {
          acc[field.name] =
            values?.[
              field.name
            ] ??
            field.default ??
            (field.type ===
            "checkbox"
              ? false
              : "");

          return acc;
        },
        {} as FormValues
      );
    }, [fields, values]);

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [form, setForm] =
    useState<FormValues>(
      initialValues
    );

  const [errors, setErrors] =
    useState<
      Record<string, string>
    >({});

  /*
  |--------------------------------------------------------------------------
  | SYNC EXTERNAL VALUES
  |--------------------------------------------------------------------------
  */

  const valuesRef =
    useRef(
      JSON.stringify(values)
    );

  useEffect(() => {
    const next =
      JSON.stringify(values);

    /*
    |--------------------------------------------------------------------------
    | SAME VALUES
    |--------------------------------------------------------------------------
    */

    if (
      valuesRef.current ===
      next
    ) {
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE REF
    |--------------------------------------------------------------------------
    */

    valuesRef.current = next;

    /*
    |--------------------------------------------------------------------------
    | SYNC FORM
    |--------------------------------------------------------------------------
    */

    setForm(initialValues);
  }, [values, initialValues]);

  /*
  |--------------------------------------------------------------------------
  | VISIBLE FIELDS
  |--------------------------------------------------------------------------
  */

  const visibleFields =
    useMemo(
      () =>
        fields.filter(
          (field) =>
            !field.hidden
        ),
      [fields]
    );

  /*
  |--------------------------------------------------------------------------
  | CHANGE
  |--------------------------------------------------------------------------
  */

  const handleChange = (
    name: string,
    value: any
  ) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    /*
    |--------------------------------------------------------------------------
    | CLEAR ERROR
    |--------------------------------------------------------------------------
    */

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  /*
  |--------------------------------------------------------------------------
  | SUBMIT
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setErrors({});

    const result =
      await onSubmit(form);

    if (!result) {
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | VALIDATION ERRORS
    |--------------------------------------------------------------------------
    */

    if (result.errors) {
      setErrors(
        result.errors
      );

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | SUCCESS / ERROR
    |--------------------------------------------------------------------------
    */

    alert(
      result.success
        ? "Data berhasil disimpan"
        : result.message ||
            "Gagal menyimpan data"
    );
  };

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      {/* FIELDS */}
      <div className="grid gap-3 md:grid-cols-2">
        {visibleFields.map(
          (field) => (
            <div
              key={field.name}
              className={
                field.col_span ===
                2
                  ? "md:col-span-2"
                  : ""
              }
            >
              <DynamicField
                field={field}
                value={
                  form?.[
                    field.name
                  ]
                }
                error={
                  errors?.[
                    field.name
                  ]
                }
                disabled={
                  loading
                }
                onChange={
                  handleChange
                }
              />
            </div>
          )
        )}
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={loading}
        className="
          inline-flex
          h-10
          items-center
          justify-center
          rounded-lg
          bg-[#005F56]
          px-4
          text-sm
          font-semibold
          text-white
          transition
          hover:bg-[#014737]
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
      >
        {loading
          ? "Saving..."
          : submitLabel}
      </button>
    </form>
  );
}

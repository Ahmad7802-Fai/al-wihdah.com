"use client";

import { memo } from "react";

import FieldText from "./field-text";
import FieldSelect from "./field-select";
import FieldCheckbox from "./field-checkbox";
import FieldTextarea from "./field-textarea";
import FieldFile from "./field-file";

/* =========================================================
   TYPES
========================================================= */

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "date"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "file";

export interface FieldOption {
  label: string;
  value: string;
}

export interface Field {
  name: string;

  label: string;

  type: FieldType;

  placeholder?: string;

  required?: boolean;

  disabled?: boolean;

  hidden?: boolean;

  default?: any;

  col_span?: number;

  rows?: number;

  options?: FieldOption[];

  accept?: string;

  multiple?: boolean;
}

export type FieldValue =
  | string
  | number
  | boolean
  | File
  | File[]
  | null
  | undefined;

type Props = {
  field: Field;

  value?: FieldValue;

  error?: string;

  disabled?: boolean;

  onChange: (
    name: string,
    value: FieldValue
  ) => void;
};

/* =========================================================
   COMPONENT MAP
========================================================= */

const fieldComponents = {

  text: FieldText,

  email: FieldText,

  password: FieldText,

  date: FieldText,

  number: FieldText,

  textarea: FieldTextarea,

  select: FieldSelect,

  checkbox: FieldCheckbox,

  file: FieldFile,
};

/* =========================================================
   NORMALIZE
========================================================= */

function normalizeValue(
  field: Field,
  value?: FieldValue
) {

  /*
  |--------------------------------------------------------------------------
  | CHECKBOX
  |--------------------------------------------------------------------------
  */

  if (field.type === "checkbox") {

    return Boolean(value);
  }

  /*
  |--------------------------------------------------------------------------
  | FILE
  |--------------------------------------------------------------------------
  */

  if (field.type === "file") {

    return value;
  }

  /*
  |--------------------------------------------------------------------------
  | NULL
  |--------------------------------------------------------------------------
  */

  if (
    value === null ||
    value === undefined
  ) {

    return "";
  }

  return value;
}

/* =========================================================
   COMPONENT
========================================================= */

function DynamicField({
  field,
  value,
  error,
  disabled = false,
  onChange,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | COMPONENT
  |--------------------------------------------------------------------------
  */

  const Component =
    fieldComponents[
      field.type as keyof typeof fieldComponents
    ];

  /*
  |--------------------------------------------------------------------------
  | INVALID
  |--------------------------------------------------------------------------
  */

  if (!Component) {

    console.warn(
      `Unsupported field type: ${field.type}`
    );

    return null;
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (

    <Component
      field={{
        ...field,

        disabled:
          disabled ||
          field.disabled,
      }}

      value={
        normalizeValue(
          field,
          value
        ) as any
      }

      error={error}

      onChange={onChange}
    />
  );
}

export default memo(
  DynamicField
);
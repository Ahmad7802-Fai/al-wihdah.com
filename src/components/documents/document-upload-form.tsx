// components/documents/document-upload-form.tsx

"use client";

import { useState } from "react";

import DynamicForm from "@/components/dynamic/dynamic-form";

import { useFormSchema } from "@/hooks/use-form-schema";

import {
  uploadDocument,
} from "@/services/document-service";

type Props = {
  onUploaded?: () => void;
};

export default function DocumentUploadForm({
  onUploaded,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | SCHEMA
  |--------------------------------------------------------------------------
  */

  const {
    schema,
  } = useFormSchema(
    "candidate_document"
  );

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [loading, setLoading] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | FIELDS
  |--------------------------------------------------------------------------
  */

  const fields =
    schema?.fields || [];

  /*
  |--------------------------------------------------------------------------
  | SUBMIT
  |--------------------------------------------------------------------------
  */

  async function handleSubmit(
    values: Record<
      string,
      any
    >
  ) {

    try {

      setLoading(true);

      const formData =
        new FormData();

      Object.entries(values)
        .forEach(
          ([key, value]) => {

            if (
              value ===
                undefined ||
              value === null ||
              value === ""
            ) {
              return;
            }

            if (
              Array.isArray(
                value
              )
            ) {

              value.forEach(
                (file) => {

                  formData.append(
                    `${key}[]`,
                    file
                  );
                }
              );

              return;
            }

            formData.append(
              key,
              value
            );
          }
        );

      await uploadDocument(
        formData
      );

      onUploaded?.();

      return {
        success: true,
        message:
          "Document uploaded",
      };

    } catch (error: any) {

      console.error(error);

      if (
        error?.response?.status ===
        422
      ) {

        return {

          success: false,

          errors:
            error.response.data
              ?.errors || {},
        };
      }

      return {

        success: false,

        message:
          error?.response?.data
            ?.message ||
          "Upload failed",
      };

    } finally {

      setLoading(false);
    }
  }

  return (
    <div
      className="
        rounded-[28px]
        border
        border-[#DDEFE3]
        bg-white
        p-6
      "
    >

      <DynamicForm
        fields={fields}
        loading={loading}
        onSubmit={handleSubmit}
        submitLabel="Upload Document"
      />

    </div>
  );
}
"use client";

import { useMemo } from "react";

import DynamicForm from "@/components/dynamic/dynamic-form";

import ProfileHeader from "@/components/profile/profile-header";

import ProfileCompletion from "@/components/profile/profile-completion";

import { useProfile } from "@/hooks/use-profile";

import { useFormSchema } from "@/hooks/use-form-schema";

/*
|--------------------------------------------------------------------------
| COMPLETION
|--------------------------------------------------------------------------
*/

function calculateCompletion(
  fields: any[],
  values: Record<string, any>
) {

  const requiredFields =
    fields.filter((field) => {

      if (field.hidden) {
        return false;
      }

      if (field.required) {
        return true;
      }

      const rules =
        field?.rules?.create ||
        field?.rules ||
        [];

      return rules.includes(
        "required"
      );
    });

  if (!requiredFields.length) {
    return 0;
  }

  const filled =
    requiredFields.filter(
      (field) => {

        const value =
          values?.[field.name];

        /*
        |--------------------------------------------------------------------------
        | BOOLEAN
        |--------------------------------------------------------------------------
        */

        if (
          typeof value ===
          "boolean"
        ) {
          return true;
        }

        /*
        |--------------------------------------------------------------------------
        | FILE
        |--------------------------------------------------------------------------
        */

        if (
          value instanceof File
        ) {
          return true;
        }

        /*
        |--------------------------------------------------------------------------
        | ARRAY
        |--------------------------------------------------------------------------
        */

        if (
          Array.isArray(value)
        ) {

          return (
            value.length > 0
          );
        }

        /*
        |--------------------------------------------------------------------------
        | EMPTY
        |--------------------------------------------------------------------------
        */

        if (
          value === null ||
          value === undefined
        ) {

          return false;
        }

        return (
          String(value).trim() !==
          ""
        );
      }
    );

  return Math.round(

    (
      filled.length /

      requiredFields.length
    )

    * 100
  );
}

/*
|--------------------------------------------------------------------------
| PAGE
|--------------------------------------------------------------------------
*/

export default function ProfilePage() {

  /*
  |--------------------------------------------------------------------------
  | PROFILE
  |--------------------------------------------------------------------------
  */

  const {
    profile,
    loading,
    saving,
    saveProfile,
  } = useProfile();

  /*
  |--------------------------------------------------------------------------
  | SCHEMA
  |--------------------------------------------------------------------------
  */

  const {
    schema,
    loading: schemaLoading,
  } = useFormSchema(
    "candidate"
  );

  /*
  |--------------------------------------------------------------------------
  | FIELDS
  |--------------------------------------------------------------------------
  */

  const fields =
    useMemo(

      () =>
        schema?.fields || [],

      [schema]
    );

  /*
  |--------------------------------------------------------------------------
  | VALUES
  |--------------------------------------------------------------------------
  */

  const values =
    useMemo(

      () => ({

        ...profile,

        birth_date:

          profile?.birth_date

            ? String(
                profile.birth_date
              ).split("T")[0]

            : "",
      }),

      [profile]
    );

  /*
  |--------------------------------------------------------------------------
  | COMPLETION
  |--------------------------------------------------------------------------
  */

  const completion =
    useMemo(

      () =>

        calculateCompletion(
          fields,
          values
        ),

      [fields, values]
    );

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (
    loading ||
    schemaLoading
  ) {

    return (

      <div
        className="
          flex
          min-h-[40vh]
          items-center
          justify-center
        "
      >

        <div
          className="
            text-sm
            font-medium
            text-slate-500
          "
        >
          Loading...
        </div>

      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (

    <section className="space-y-4">

      {/* HEADER */}
      <ProfileHeader />

      {/* COMPLETION */}
      <ProfileCompletion
        percent={completion}
      />

      {/* FORM */}
      <div
        className="
          rounded-3xl
          border border-[#DDEFE3]
          bg-white
          p-4
          sm:p-5
        "
      >

        <DynamicForm
          fields={fields}
          values={values}
          loading={saving}
          submitLabel="Save Profile"
          onSubmit={saveProfile}
        />

      </div>

    </section>
  );
}
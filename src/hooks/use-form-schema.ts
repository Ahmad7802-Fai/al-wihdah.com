"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { getFormSchema } from "@/services/form-service";

/* =========================================================
   TYPES
========================================================= */

type State<T> = {
  data: T | null;

  loading: boolean;

  error: string | null;
};

/* =========================================================
   HOOK
========================================================= */

export function useFormSchema<
  T = any
>(name: string) {
  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [state, setState] =
    useState<State<T>>({
      data: null,

      loading: true,

      error: null,
    });

  /*
  |--------------------------------------------------------------------------
  | FETCH
  |--------------------------------------------------------------------------
  */

  const fetchSchema =
    useCallback(async () => {
      if (!name) {
        return;
      }

      try {
        setState((prev) => ({
          ...prev,

          loading: true,

          error: null,
        }));

        const response =
          await getFormSchema(
            name
          );

        setState({
          data: response,

          loading: false,

          error: null,
        });
      } catch (error: any) {
        console.error(error);

        setState({
          data: null,

          loading: false,

          error:
            error?.response
              ?.data?.message ||
            "Failed load schema",
        });
      }
    }, [name]);

  /*
  |--------------------------------------------------------------------------
  | EFFECT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    fetchSchema();
  }, [fetchSchema]);

  /*
  |--------------------------------------------------------------------------
  | RETURN
  |--------------------------------------------------------------------------
  */

  return {
    schema: state.data,

    loading:
      state.loading,

    error: state.error,

    refetch:
      fetchSchema,
  };
}

// "use client";

// import { useEffect, useState } from "react";

// import { getFormSchema } from "@/services/form-service";

// export function useFormSchema(
//   name: string
// ) {

//   const [schema, setSchema] =
//     useState<any>(null);

//   const [loading, setLoading] =
//     useState(true);

//   const [error, setError] =
//     useState<string | null>(null);

//   async function fetchSchema() {

//     try {

//       setLoading(true);

//       const response =
//         await getFormSchema(name);

//       console.log(
//         "FORM SCHEMA:",
//         response
//       );

//       setSchema(response);

//     } catch (error: any) {

//       console.log(error);

//       setError(
//         error?.response?.data?.message ||
//         "Failed load schema"
//       );

//     } finally {

//       setLoading(false);
//     }
//   }

//   useEffect(() => {

//     if (name) {
//       fetchSchema();
//     }

//   }, [name]);

//   return {

//     schema,

//     loading,

//     error,

//     refetch: fetchSchema,
//   };
// }
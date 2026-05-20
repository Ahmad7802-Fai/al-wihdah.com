"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  getMyApplications,
} from "@/services/application-service";

export function useApplications() {

  const [items, setItems] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function fetchApplications() {

    try {

      setLoading(true);

      const response =
        await getMyApplications();

      setItems(
        response?.data || []
      );

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  }

  useEffect(() => {

    fetchApplications();

  }, []);

  return {

    items,

    loading,

    refetch:
      fetchApplications,
  };
}

// "use client";

// import { useEffect, useState } from "react";

// import {
//   getMyApplications,
// } from "@/services/application-service";

// export function useApplications() {

//   const [applications, setApplications] =
//     useState<any[]>([]);

//   const [loading, setLoading] =
//     useState(true);

//   async function fetchApplications() {

//     try {

//       setLoading(true);

//       const response =
//         await getMyApplications();

//       setApplications(
//         response.data || []
//       );

//     } catch (error) {

//       console.log(error);

//     } finally {

//       setLoading(false);
//     }
//   }

//   useEffect(() => {

//     fetchApplications();

//   }, []);

//   return {

//     applications,

//     loading,

//     refetch: fetchApplications,
//   };
// }
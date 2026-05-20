"use client";

import DocumentGrid from "@/components/documents/document-grid";

import DocumentUploadForm from "@/components/documents/document-upload-form";

import { useDocuments } from "@/hooks/use-documents";

/* =========================================================
   PAGE
========================================================= */

export default function DocumentsPage() {

  /*
  |--------------------------------------------------------------------------
  | HOOKS
  |--------------------------------------------------------------------------
  */

  const {

    documents,

    loading,

    remove,

    refetch,

  } = useDocuments();

  /*
  |--------------------------------------------------------------------------
  | DELETE
  |--------------------------------------------------------------------------
  */

  async function handleDelete(
    id: number
  ) {

    const confirmed =
      confirm(
        "Delete this document?"
      );

    if (!confirmed) {
      return;
    }

    await remove(id);
  }

  /*
  |--------------------------------------------------------------------------
  | PAGE
  |--------------------------------------------------------------------------
  */

  return (
    <section className="space-y-5">

      {/* HEADER */}
      <div>

        <p
          className="
            text-[10px]
            font-black
            uppercase
            tracking-[0.3em]
            text-[#94A3B8]
          "
        >
          Documents
        </p>

        <h1
          className="
            mt-1
            text-3xl
            font-black
            tracking-[-0.04em]
            text-[#0F172A]
          "
        >
          Candidate Documents
        </h1>

      </div>

      {/* FORM */}
      <DocumentUploadForm
        onUploaded={refetch}
      />

      {/* LIST */}
      {!loading && (

        <DocumentGrid
          items={documents}
          onDelete={handleDelete}
        />

      )}

    </section>
  );
}

// "use client";

// import {
//   useEffect,
//   useState,
// } from "react";

// import DocumentGrid from "@/components/documents/document-grid";
// import DocumentUploadForm from "@/components/documents/document-upload-form";

// import {
//   deleteDocument,
//   getMyDocuments,
// } from "@/services/document-service";

// /* =========================================================
//    COMPONENT
// ========================================================= */

// export default function DocumentsPage() {

//   /*
//   |--------------------------------------------------------------------------
//   | STATE
//   |--------------------------------------------------------------------------
//   */

//   const [documents, setDocuments] =
//     useState<any[]>([]);

//   const [loading, setLoading] =
//     useState(true);

//   /*
//   |--------------------------------------------------------------------------
//   | LOAD DOCUMENTS
//   |--------------------------------------------------------------------------
//   */

//   useEffect(() => {

//     loadDocuments();

//   }, []);

//   async function loadDocuments() {

//     try {

//       setLoading(true);

//       const response =
//         await getMyDocuments();

//       setDocuments(
//         response?.data || []
//       );

//     } catch (error) {

//       console.error(error);

//     } finally {

//       setLoading(false);
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | DELETE
//   |--------------------------------------------------------------------------
//   */

//   async function handleDelete(
//     id: number
//   ) {

//     const confirmed =
//       confirm(
//         "Delete this document?"
//       );

//     if (!confirmed) {
//       return;
//     }

//     try {

//       await deleteDocument(
//         id
//       );

//       await loadDocuments();

//     } catch (error) {

//       console.error(error);
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | PAGE
//   |--------------------------------------------------------------------------
//   */

//   return (
//     <section className="space-y-5">

//       {/* HEADER */}
//       <div>

//         <p
//           className="
//             text-[10px]
//             font-black
//             uppercase
//             tracking-[0.3em]
//             text-[#94A3B8]
//           "
//         >
//           Documents
//         </p>

//         <h1
//           className="
//             mt-1
//             text-3xl
//             font-black
//             tracking-[-0.04em]
//             text-[#0F172A]
//           "
//         >
//           Candidate Documents
//         </h1>

//       </div>

//       {/* FORM */}
//       <DocumentUploadForm
//         onUploaded={
//           loadDocuments
//         }
//       />

//       {/* LIST */}
//       {!loading && (

//         <DocumentGrid
//           items={documents}
//           onDelete={
//             handleDelete
//           }
//         />

//       )}

//     </section>
//   );
// }
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  deleteDocument,
  getMyDocuments,
  uploadDocument,
} from "@/services/document-service";

type UploadResult = {
  success: boolean;

  data?: any;

  message?: string;
};

export function useDocuments() {

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [documents, setDocuments] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [uploading, setUploading] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | FETCH DOCUMENTS
  |--------------------------------------------------------------------------
  */

  const fetchDocuments =
    useCallback(async () => {

      try {

        setLoading(true);

        const response =
          await getMyDocuments();

        /*
        |--------------------------------------------------------------------------
        | NORMALIZE RESPONSE
        |--------------------------------------------------------------------------
        */

        const items =
          Array.isArray(
            response?.data
          )
            ? response.data
            : Array.isArray(
                response?.data?.data
              )
            ? response.data.data
            : [];

        setDocuments(items);

      } catch (error) {

        console.error(error);

        setDocuments([]);

      } finally {

        setLoading(false);
      }
    }, []);

  /*
  |--------------------------------------------------------------------------
  | UPLOAD
  |--------------------------------------------------------------------------
  */

  async function upload(
    payload: FormData
  ): Promise<UploadResult> {

    try {

      setUploading(true);

      const response =
        await uploadDocument(
          payload
        );

      await fetchDocuments();

      return {

        success: true,

        data:
          response?.data,
      };

    } catch (error: any) {

      console.error(error);

      return {

        success: false,

        message:
          error?.response?.data
            ?.message ||
          "Upload failed",
      };

    } finally {

      setUploading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | DELETE
  |--------------------------------------------------------------------------
  */

  async function remove(
    id: number
  ) {

    try {

      await deleteDocument(id);

      await fetchDocuments();

    } catch (error) {

      console.error(error);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | INIT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    fetchDocuments();

  }, [fetchDocuments]);

  /*
  |--------------------------------------------------------------------------
  | EXPORTS
  |--------------------------------------------------------------------------
  */

  return {

    documents,

    loading,

    uploading,

    upload,

    remove,

    refetch:
      fetchDocuments,
  };
}
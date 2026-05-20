import api from "@/lib/axios";

/*
|--------------------------------------------------------------------------
| BASE URL
|--------------------------------------------------------------------------
*/

const BASE_URL =
  "/me/candidate-documents";

/*
|--------------------------------------------------------------------------
| GET MY DOCUMENTS
|--------------------------------------------------------------------------
*/

export async function getMyDocuments() {
  const response =
    await api.get(
      BASE_URL
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| UPLOAD DOCUMENT
|--------------------------------------------------------------------------
*/

export async function uploadDocument(
  payload: FormData
) {
  const response =
    await api.post(
      BASE_URL,
      payload,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| DELETE DOCUMENT
|--------------------------------------------------------------------------
*/

export async function deleteDocument(
  id: number
) {
  const response =
    await api.delete(
      `${BASE_URL}/${id}`
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| UPDATE DOCUMENT
|--------------------------------------------------------------------------
*/

export async function updateDocument(
  id: number,
  payload: FormData
) {
  /*
  |--------------------------------------------------------------------------
  | METHOD SPOOFING
  |--------------------------------------------------------------------------
  */

  payload.append(
    "_method",
    "PUT"
  );

  const response =
    await api.post(
      `${BASE_URL}/${id}`,
      payload,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

  return response.data;
}


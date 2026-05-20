import api from "@/lib/axios";

/*
|--------------------------------------------------------------------------
| GET FORM SCHEMA
|--------------------------------------------------------------------------
*/

export async function getFormSchema(
  name: string
) {

  const response =
    await api.get(
      `/forms/${name}`
    );

  return response.data;
}
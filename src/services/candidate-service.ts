import api from "@/lib/axios";

/*
|--------------------------------------------------------------------------
| GET MY PROFILE
|--------------------------------------------------------------------------
*/

export async function getMyProfile() {

  const response =
    await api.get("/me");

  return response.data;
}

/*
|--------------------------------------------------------------------------
| UPDATE MY PROFILE
|--------------------------------------------------------------------------
*/

export async function updateMyProfile(
  payload: any
) {

  const response =
    await api.put(
      "/me",
      payload
    );

  return response.data;
}
import api from "@/lib/axios";

/*
|--------------------------------------------------------------------------
| APPLY
|--------------------------------------------------------------------------
*/

export async function applyJob(
  jobId: number
) {

  const response =
    await api.post(
      `/jobs/${jobId}/apply`
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| CAN APPLY
|--------------------------------------------------------------------------
*/

export async function checkCanApply(
  jobId: number
) {

  const response =
    await api.get(
      `/jobs/${jobId}/can-apply`
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| MY APPLICATIONS
|--------------------------------------------------------------------------
*/

export async function getMyApplications() {

  const response =
    await api.get(
      "/me/applications"
    );

  return response.data;
}
// import api from "@/lib/axios";

// /*
// |--------------------------------------------------------------------------
// | MY APPLICATIONS
// |--------------------------------------------------------------------------
// */

// export async function myApplicationsRequest() {

//   const response =
//     await api.get(
//       "/me/applications"
//     );

//   return response.data;
// }
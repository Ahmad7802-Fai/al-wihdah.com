import api from "@/lib/axios";

/*
|--------------------------------------------------------------------------
| GET JOBS
|--------------------------------------------------------------------------
*/

export async function getJobs(
  params?: Record<
    string,
    any
  >
) {

  const response =
    await api.get(
      "/jobs",
      {
        params,
      }
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| GET JOB DETAIL
|--------------------------------------------------------------------------
*/

export async function getJobDetail(
  id: number | string
) {

  const response =
    await api.get(
      `/jobs/${id}`
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| APPLY JOB
|--------------------------------------------------------------------------
*/

export async function applyJob(
  jobId: number | string
) {

  const response =
    await api.post(
      "/me/applications",
      {
        job_id: jobId,
      }
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| CHECK CAN APPLY
|--------------------------------------------------------------------------
*/

export async function canApplyJob(
  jobId: number | string
) {

  const response =
    await api.get(
      `/jobs/${jobId}/can-apply`
    );

  return response.data;
}


// import api from "@/lib/axios";

// /*
// |--------------------------------------------------------------------------
// | TYPES
// |--------------------------------------------------------------------------
// */

// export type Job = {
//   id: number;

//   title: string;

//   company_name: string;

//   location: string;

//   job_type: string;

//   quota: number | null;

//   is_active: boolean;

//   deadline: string | null;

//   created_at: string;

//   salary_range: {
//     from: number;
//     to: number;
//   };
// };

// /*
// |--------------------------------------------------------------------------
// | GET JOBS
// |--------------------------------------------------------------------------
// */

// export async function getJobs() {

//   const response =
//     await api.get("/jobs");

//   return response.data;
// }

// /*
// |--------------------------------------------------------------------------
// | GET DETAIL
// |--------------------------------------------------------------------------
// */

// export async function getJobDetail(
//   id: string | number
// ) {

//   const response =
//     await api.get(
//       `/jobs/${id}`
//     );

//   return response.data;
// }

// /*
// |--------------------------------------------------------------------------
// | APPLY JOB
// |--------------------------------------------------------------------------
// */

// export async function applyJob(
//   id: string | number
// ) {

//   const response =
//     await api.post(
//       `/jobs/${id}/apply`
//     );

//   return response.data;
// }

// /*
// |--------------------------------------------------------------------------
// | CHECK CAN APPLY
// |--------------------------------------------------------------------------
// */

// export async function canApplyJob(
//   id: string | number
// ) {

//   const response =
//     await api.get(
//       `/jobs/${id}/can-apply`
//     );

//   return response.data;
// }
import JobDetail from "@/components/jobs/job-detail";

import {
  getJobDetail,
} from "@/services/job-service";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

/* =========================================================
   PAGE
========================================================= */

export default async function JobDetailPage({
  params,
}: Props) {

  const { id } =
    await params;

  /*
  |--------------------------------------------------------------------------
  | FETCH
  |--------------------------------------------------------------------------
  */

  const response =
    await getJobDetail(id);

  /*
  |--------------------------------------------------------------------------
  | DATA
  |--------------------------------------------------------------------------
  */

  const job =
    response?.data?.data ||
    response?.data;

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <JobDetail
      job={job}
    />
  );
}
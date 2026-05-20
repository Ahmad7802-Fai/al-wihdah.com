import ApplyClient from "./apply-client";

import {
  getJobDetail,
} from "@/services/job-service";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApplyPage({
  params,
}: Props) {

  const { id } =
    await params;

  const response =
    await getJobDetail(id);

  return (
    <ApplyClient
      job={response.data}
    />
  );
}
export type Application = {
  id: number;

  status: string;

  created_at: string;

  job: {
    id: number;
    title: string;
    country?: {
      name: string;
    };
  };
};
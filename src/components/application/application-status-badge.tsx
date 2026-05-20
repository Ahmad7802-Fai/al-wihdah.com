type Props = {
  status?: string;
};

export default function ApplicationStatusBadge({
  status,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | PENDING
  |--------------------------------------------------------------------------
  */

  if (status === "pending") {

    return (
      <div
        className="
          rounded-full
          bg-yellow-100
          px-3
          py-1
          text-[10px]
          font-black
          text-yellow-700
        "
      >
        PENDING
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | REVIEWED
  |--------------------------------------------------------------------------
  */

  if (status === "reviewed") {

    return (
      <div
        className="
          rounded-full
          bg-blue-100
          px-3
          py-1
          text-[10px]
          font-black
          text-blue-700
        "
      >
        REVIEWED
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | SHORTLISTED
  |--------------------------------------------------------------------------
  */

  if (status === "shortlisted") {

    return (
      <div
        className="
          rounded-full
          bg-purple-100
          px-3
          py-1
          text-[10px]
          font-black
          text-purple-700
        "
      >
        SHORTLISTED
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | INTERVIEW
  |--------------------------------------------------------------------------
  */

  if (status === "interview") {

    return (
      <div
        className="
          rounded-full
          bg-indigo-100
          px-3
          py-1
          text-[10px]
          font-black
          text-indigo-700
        "
      >
        INTERVIEW
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | HIRED
  |--------------------------------------------------------------------------
  */

  if (status === "hired") {

    return (
      <div
        className="
          rounded-full
          bg-green-100
          px-3
          py-1
          text-[10px]
          font-black
          text-green-700
        "
      >
        HIRED
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | REJECTED
  |--------------------------------------------------------------------------
  */

  return (
    <div
      className="
        rounded-full
        bg-red-100
        px-3
        py-1
        text-[10px]
        font-black
        text-red-700
      "
    >
      REJECTED
    </div>
  );
}
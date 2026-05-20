type Props = {
  status?: string;
};

export default function DocumentStatusBadge({
  status,
}: Props) {

  /*
  |--------------------------------------------------------------------------
  | EMPTY
  |--------------------------------------------------------------------------
  */

  if (
    !status ||
    status === "empty"
  ) {

    return (
      <div
        className="
          rounded-full
          bg-slate-100
          px-3
          py-1
          text-[10px]
          font-black
          text-slate-500
        "
      >
        EMPTY
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | VERIFIED
  |--------------------------------------------------------------------------
  */

  if (status === "verified") {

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
        VERIFIED
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | REJECTED
  |--------------------------------------------------------------------------
  */

  if (status === "rejected") {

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

  /*
  |--------------------------------------------------------------------------
  | PENDING
  |--------------------------------------------------------------------------
  */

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


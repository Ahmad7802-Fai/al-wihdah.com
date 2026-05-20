import DocumentStatusBadge from "./document-status-badge";

type Props = {
  item: any;

  onDelete?: (
    id: number
  ) => void;
};

export default function DocumentCard({
  item,
  onDelete,
}: Props) {

  return (
    <div
      className="
        rounded-[24px]
        border
        border-[#DDEFE3]
        bg-white
        p-5
      "
    >

      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">

          <p
            className="
              text-[10px]
              font-black
              uppercase
              tracking-[0.18em]
              text-[#94A3B8]
            "
          >
            Document
          </p>

          <h3
            className="
              mt-2
              truncate
              text-[18px]
              font-black
              tracking-[-0.04em]
              text-[#0F172A]
            "
          >
            {item.type_label ||
              item.type}
          </h3>

          <p className="mt-1 truncate text-sm text-slate-500">
            {item.file_name}
          </p>

          {item.number && (

            <p className="mt-2 text-sm text-slate-500">
              No:
              {" "}
              {item.number}
            </p>

          )}

        </div>

        <DocumentStatusBadge
          status={item.status}
        />

      </div>

      {/* NOTES */}
      {item.notes && (

        <div
          className="
            mt-4
            rounded-xl
            bg-red-50
            p-3
            text-sm
            text-red-700
          "
        >
          {item.notes}
        </div>
      )}

      {/* PREVIEW */}
      {item.mime_type?.includes(
        "image"
      ) && (

        <img
          src={item.file_url}
          alt={item.type}
          className="
            mt-4
            h-40
            w-full
            rounded-xl
            object-cover
          "
        />

      )}

      {/* DATES */}
      {(item.issued_at ||
        item.expired_at) && (

        <div className="mt-4 space-y-1 text-sm text-slate-500">

          {item.issued_at && (

            <p>
              Issued:
              {" "}
              {item.issued_at}
            </p>

          )}

          {item.expired_at && (

            <p>
              Expired:
              {" "}
              {item.expired_at}
            </p>

          )}

        </div>

      )}

      {/* ACTIONS */}
      <div className="mt-5 flex gap-2">

        <a
          href={item.file_url}
          target="_blank"
          className="
            inline-flex
            h-10
            items-center
            justify-center
            rounded-xl
            bg-[#005F56]
            px-4
            text-sm
            font-semibold
            text-white
          "
        >
          View
        </a>

        {onDelete && (

          <button
            type="button"
            onClick={() =>
              onDelete(item.id)
            }
            className="
              inline-flex
              h-10
              items-center
              justify-center
              rounded-xl
              border
              border-red-200
              px-4
              text-sm
              font-semibold
              text-red-600
            "
          >
            Delete
          </button>

        )}

      </div>

    </div>
  );
}
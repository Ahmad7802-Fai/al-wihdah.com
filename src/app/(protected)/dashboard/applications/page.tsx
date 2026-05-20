"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  Briefcase,
  Clock3,
  ArrowRight,
} from "lucide-react";

import {
  getMyApplications,
} from "@/services/application-service";

type Application = {

  id: number;

  status: string;

  applied_at: string;

  job: {

    id: number;

    title: string;

    salary?: number;

    country?: {
      name: string;
    };
  };
};

const STATUS_STYLES: Record<
  string,
  string
> = {

  applied:
    "bg-blue-100 text-blue-700",

  screening:
    "bg-yellow-100 text-yellow-700",

  interview:
    "bg-purple-100 text-purple-700",

  medical:
    "bg-orange-100 text-orange-700",

  visa:
    "bg-cyan-100 text-cyan-700",

  deployed:
    "bg-green-100 text-green-700",

  rejected:
    "bg-red-100 text-red-700",
};

function formatStatus(
  value: string
) {

  return value
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (l) => l.toUpperCase()
    );
}

function formatDate(
  value: string
) {

  return new Date(value)
    .toLocaleDateString(
      "id-ID",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
}

export default function ApplicationsPage() {

  /*
  |--------------------------------------------------------------------------
  | STATE
  |--------------------------------------------------------------------------
  */

  const [loading, setLoading] =
    useState(true);

  const [applications, setApplications] =
    useState<Application[]>([]);

  /*
  |--------------------------------------------------------------------------
  | FETCH
  |--------------------------------------------------------------------------
  */

  async function fetchApplications() {

    try {

      setLoading(true);

      const response =
        await getMyApplications();

      setApplications(
        response?.data || []
      );

    } catch (error) {

      console.error(
        "Failed fetch applications:",
        error
      );

    } finally {

      setLoading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | INIT
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    fetchApplications();

  }, []);

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loading) {

    return (

      <section className="min-h-screen bg-[#F7FAF8]">

        <div
          className="
            mx-auto
            max-w-5xl
            px-4
            py-6
            lg:px-8
            lg:py-10
          "
        >

          <div
            className="
              mb-6
              h-10
              w-64
              animate-pulse
              rounded-xl
              bg-gray-200
            "
          />

          <div className="space-y-4">

            {Array.from({
              length: 3,
            }).map((_, index) => (

              <div
                key={index}
                className="
                  h-40
                  animate-pulse
                  rounded-[28px]
                  border
                  border-[#E2EFE8]
                  bg-white
                "
              />

            ))}

          </div>

        </div>

      </section>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | EMPTY
  |--------------------------------------------------------------------------
  */

  if (!applications.length) {

    return (

      <section className="min-h-screen bg-[#F7FAF8]">

        <div
          className="
            mx-auto
            flex
            max-w-3xl
            flex-col
            items-center
            justify-center
            px-4
            py-24
            text-center
          "
        >

          <div
            className="
              mb-6
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-[#E8F3ED]
            "
          >

            <Briefcase
              className="h-10 w-10 text-[#005F56]"
            />

          </div>

          <h1
            className="
              text-3xl
              font-bold
              text-[#111827]
            "
          >
            Belum Ada Lamaran
          </h1>

          <p
            className="
              mt-3
              max-w-md
              text-[#6B7280]
            "
          >
            Kamu belum pernah melamar pekerjaan.
            Mulai cari pekerjaan luar negeri sekarang.
          </p>

          <Link
            href="/jobs"
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              rounded-2xl
              bg-[#005F56]
              px-6
              py-4
              text-sm
              font-semibold
              text-white
              transition
              hover:opacity-90
            "
          >

            Explore Jobs

            <ArrowRight className="h-4 w-4" />

          </Link>

        </div>

      </section>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | PAGE
  |--------------------------------------------------------------------------
  */

  return (

    <section className="min-h-screen bg-[#F7FAF8]">

      <div
        className="
          mx-auto
          max-w-5xl
          px-4
          py-6
          lg:px-8
          lg:py-10
        "
      >

        {/* HEADER */}
        <div className="mb-8">

          <p
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.28em]
              text-[#7A8B85]
            "
          >
            Dashboard
          </p>

          <h1
            className="
              mt-2
              text-4xl
              font-bold
              text-[#111827]
            "
          >
            My Applications
          </h1>

          <p
            className="
              mt-3
              max-w-2xl
              text-[#6B7280]
            "
          >
            Pantau status proses recruitment dan
            perkembangan lamaran pekerjaan luar
            negeri kamu.
          </p>

        </div>

        {/* LIST */}
        <div className="space-y-5">

          {applications.map((item) => (

            <div
              key={item.id}
              className="
                rounded-[32px]
                border
                border-[#E2EFE8]
                bg-white
                p-6
                shadow-sm
              "
            >

              <div
                className="
                  flex
                  flex-col
                  gap-5
                  lg:flex-row
                  lg:items-center
                  lg:justify-between
                "
              >

                {/* LEFT */}
                <div className="space-y-4">

                  <div>

                    <h2
                      className="
                        text-2xl
                        font-bold
                        text-[#111827]
                      "
                    >
                      {item.job?.title}
                    </h2>

                    <p
                      className="
                        mt-2
                        text-sm
                        text-[#6B7280]
                      "
                    >
                      {
                        item.job?.country?.name
                      }
                    </p>

                  </div>

                  <div
                    className="
                      flex
                      flex-wrap
                      items-center
                      gap-3
                    "
                  >

                    <span
                      className={`
                        inline-flex
                        items-center
                        rounded-full
                        px-4
                        py-2
                        text-xs
                        font-semibold
                        ${STATUS_STYLES[item.status]}
                      `}
                    >

                      {formatStatus(
                        item.status
                      )}

                    </span>

                    <span
                      className="
                        inline-flex
                        items-center
                        gap-2
                        text-sm
                        text-[#6B7280]
                      "
                    >

                      <Clock3 className="h-4 w-4" />

                      Applied on{" "}

                      {formatDate(
                        item.applied_at
                      )}

                    </span>

                  </div>

                </div>

                {/* RIGHT */}
                <div>

                  <Link
                    href={`/jobs/${item.job?.id}`}
                    className="
                      inline-flex
                      items-center
                      gap-2
                      rounded-2xl
                      border
                      border-[#D7E8DF]
                      bg-[#F7FAF8]
                      px-5
                      py-3
                      text-sm
                      font-semibold
                      text-[#005F56]
                      transition
                      hover:bg-[#EEF6F1]
                    "
                  >

                    View Job

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
import { Suspense } from "react";

import EmailVerifyClient from "./email-verify-client";

export default function Page() {

  return (

    <Suspense
      fallback={

        <main
          className="
            flex min-h-screen
            items-center justify-center
          "
        >

          <div className="text-sm text-slate-500">
            Loading...
          </div>

        </main>
      }
    >

      <EmailVerifyClient />

    </Suspense>
  );
}
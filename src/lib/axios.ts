import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL,

  headers: {
    Accept: "application/json",
    "Content-Type":
      "application/json",
  },
});

/*
|--------------------------------------------------------------------------
| REQUEST INTERCEPTOR
|--------------------------------------------------------------------------
*/

api.interceptors.request.use(
  (config) => {

    if (
      typeof window !==
      "undefined"
    ) {

      const storage =
        localStorage.getItem(
          "alwihdah-auth"
        );

      if (storage) {

        try {

          const parsed =
            JSON.parse(storage);

          /*
          |--------------------------------------------------------------------------
          | SUPPORT MULTIPLE STRUCTURES
          |--------------------------------------------------------------------------
          */

          const token =
            parsed?.state?.token ||
            parsed?.token;

          if (token) {

            config.headers.Authorization =
              `Bearer ${token}`;
          }

        } catch (error) {

          console.error(
            "Auth parse error:",
            error
          );
        }
      }
    }

    return config;
  },

  (error) => {

    return Promise.reject(
      error
    );
  }
);

/*
|--------------------------------------------------------------------------
| RESPONSE INTERCEPTOR
|--------------------------------------------------------------------------
*/

api.interceptors.response.use(
  (response) => response,

  (error) => {

    if (
      error?.response?.status ===
      401
    ) {

      localStorage.removeItem(
        "alwihdah-auth"
      );

      if (
        typeof window !==
        "undefined"
      ) {

        window.location.href =
          "/login";
      }
    }

    return Promise.reject(
      error
    );
  }
);

export default api;
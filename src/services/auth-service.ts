// src/services/auth-service.ts

import api from "@/lib/axios";

/*
|--------------------------------------------------------------------------
| LOGIN
|--------------------------------------------------------------------------
*/

export async function loginRequest(
  payload: {
    email: string;
    password: string;
  }
) {

  const response =
    await api.post(
      "/auth/login",
      payload
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| REGISTER
|--------------------------------------------------------------------------
*/

export async function registerRequest(
  payload: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }
) {

  const response =
    await api.post(
      "/auth/register",
      payload
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| FORGOT PASSWORD
|--------------------------------------------------------------------------
*/

export async function forgotPasswordRequest(
  payload: {
    email: string;
  }
) {

  const response =
    await api.post(
      "/auth/forgot-password",
      payload
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| RESET PASSWORD
|--------------------------------------------------------------------------
*/

export async function resetPasswordRequest(
  payload: {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
  }
) {

  const response =
    await api.post(
      "/auth/reset-password",
      payload
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| VERIFY EMAIL
|--------------------------------------------------------------------------
*/

export async function verifyEmailRequest(
  token: string
) {

  const response =
    await api.post(
      "/auth/email/verify",
      {
        token,
      }
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| RESEND VERIFICATION
|--------------------------------------------------------------------------
*/

export async function resendVerificationRequest(
  email: string
) {

  const response =
    await api.post(
      "/auth/email/resend",
      {
        email,
      }
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| AUTH ME
|--------------------------------------------------------------------------
*/

export async function authMeRequest() {

  const response =
    await api.get(
      "/auth/me"
    );

  return response.data;
}

/*
|--------------------------------------------------------------------------
| LOGOUT
|--------------------------------------------------------------------------
*/

export async function logoutRequest() {

  const response =
    await api.post(
      "/auth/logout"
    );

  return response.data;
}


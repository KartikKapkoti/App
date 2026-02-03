import {apiClient} from './client';

export interface LoginResult {
  userId: string;
  raw: unknown;
}

export interface OtpResult {
  token: string;
  raw: unknown;
}

export async function login(
  username: string,
  password: string,
): Promise<LoginResult> {
  const response = await apiClient.post('/login.php', {
    userid: username,
    password,
  });

  const data = response.data as any;

  const userId =
    data?.user_id ??
    data?.userId ??
    data?.userid ??
    data?.id ??
    data?.data?.user_id ??
    data?.data?.userid;

  if (!userId) {
    throw new Error('Login succeeded but no user ID was returned.');
  }

  return {userId: String(userId), raw: data};
}

export async function verifyOtp(
  userId: string,
  otp: string,
): Promise<OtpResult> {
  const response = await apiClient.post('/verify_otp.php', {
    userid: userId,
    otp,
  });

  const data = response.data as any;

  const token =
    data?.token ??
    data?.access_token ??
    data?.auth_token ??
    data?.jwt ??
    data?.jwt_token ??
    data?.access ??
    data?.data?.token;

  if (!token) {
    throw new Error('OTP verification succeeded but no token was returned.');
  }

  return {token: String(token), raw: data};
}


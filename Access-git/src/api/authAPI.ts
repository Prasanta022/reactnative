/**
 * Authentication API endpoints
 */

import axiosInstance from './apiClient';

export interface LoginRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

/**
 * Login user with credentials
 */
export const loginUser = async (credentials: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>('/auth/login', credentials);
  return response.data;
};

/**
 * Logout user
 */
export const logoutUser = async (): Promise<LogoutResponse> => {
  const response = await axiosInstance.post<LogoutResponse>('/auth/logout');
  return response.data;
};

/**
 * Verify auth token
 */
export const verifyToken = async (token: string): Promise<boolean> => {
  try {
    const response = await axiosInstance.post('/auth/verify', { token });
    return response.status === 200;
  } catch {
    return false;
  }
};
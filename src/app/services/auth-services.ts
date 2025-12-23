// services/endUser-services.ts
import axios from 'axios';
import axiosInstance from "./axios-Instance";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Optional: If you need auth tokens
api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---------- All API Calls ----------
export const ageVerification = async (payload: {
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO string: 'YYYY-MM-DDTHH:mm:ss.sssZ'
  email: string;
  phoneNumber: string;
}) => {
  const response = await api.post('/Contact/AgeVerification', payload);
  return response.data;
};

const userAuthenticate = (data: { email: string; password: string, ismobile: boolean }) => {
  return api.post('/Auth/UserAuthenticate', data)
}

export const ChangePassword = async (data: any) => {
  const response = await axiosInstance.post('/Auth/ChangePassword', data)
  return response.data;
}

export const ForgotPassword = async (emailId: any) => {
  const response = await axiosInstance.post('/Auth/ForgotPassword', emailId)
  return response.data;
}

export const VerifyResetPassword = async (userDetails: any) => {
  const response = await axiosInstance.post('/Auth/VerifyResetPassword', userDetails)
  return response.data;
}
export const UpdateUserRegistration = async (userDetails: any) => {

  const response = await axiosInstance.post('/User/UpdateUserRegistration', userDetails)
  return response.data;
}

export const getAllActiveUser = async (userDetails: any) => {

  const response = await axiosInstance.post('/User/GetAllActiveUser', userDetails)
  return response.data;
}

export const googleAuthenticate = async (accessToken: string) => {
  const response = await axiosInstance.post(
    '/Auth/GoogleAuthenticate/google-authenticate',
    {
      accessToken: accessToken,
      ismobile: false

    }
  );
  return response.data;
};


// Add other APIs similarly:
// export const loginUser = async (payload: LoginType) => {
//   return await api.post('/auth/login', payload);
// };
const authServices = {
  ageVerification,
  userAuthenticate,
  ChangePassword,
  ForgotPassword,
  VerifyResetPassword,
  UpdateUserRegistration,
  googleAuthenticate,
  getAllActiveUser
};

export default authServices;
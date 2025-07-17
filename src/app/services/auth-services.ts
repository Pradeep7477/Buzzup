// services/endUser-services.ts
import axios from 'axios';

const BASE_URL = 'https://chugcartapi-dev.azurewebsites.net/api';

const api = axios.create({
  baseURL: BASE_URL,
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

const userAuthenticate = (data:{email:string; password:string})=>{
    return api.post('/User/UserAuthenticate', data)
}

// Add other APIs similarly:
// export const loginUser = async (payload: LoginType) => {
//   return await api.post('/auth/login', payload);
// };
const authServices = {
  ageVerification,
  userAuthenticate,
};

export default authServices;
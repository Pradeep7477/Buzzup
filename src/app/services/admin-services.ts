// services/admin-services.ts
import axios from 'axios';

const BASE_URL = 'https://chugcartapi-dev.azurewebsites.net/api';

// Create Axios instance for admin
const adminApi = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// Interceptor to attach Bearer token automatically
adminApi.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// ----------- Admin APIs -----------

// Add Business
export const createBusiness = async (businessData: any) => {
    const response = await adminApi.post('/Business/CreateBusiness', businessData);
    return response.data;
};

// Get Master Feature
export const getEventFeatureList = async () => {
    const response = await adminApi.get('/Business/GetEventFeatureList');
    return response.data.data;
};

// Get All Business
export const getAllBusinessList = async () => {
    const response = await adminApi.get('/Business/GetBusinessList');
    return response.data;
};

// Get Business Details By Id
export const getBusinessDetailsById = async (id: number) => {
    const response = await adminApi.get(`/Business/GetBussinessById?businessId=${id}`);
    return response.data;
};


// Update Business
export const updateBusiness = async (data: any) => {
    const response = await adminApi.put('/Business/UpdateBusiness', data);
    return response.data;
};

// Export services
const adminServices = {
    createBusiness,
    getEventFeatureList,
    getAllBusinessList
    // getBusinessDetailsById,
    // updateBusiness,
};

export default adminServices;

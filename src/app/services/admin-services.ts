// services/admin-services.ts
import axios from 'axios';


// Create Axios instance for admin
const adminApi = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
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

// Get Busiess Feature
export const getBusinessFeatureList = async () => {
    const response = await adminApi.get('/Business/GetBusinessFeatureList');
    return response.data.data;
};

// get Bussiness Category List
export const getBusinessCategoryList = async () => {
    const response = await adminApi.get('/Business/GetCategoryList');
    return response.data.data;
};

// get Master Menu Category List
export const getBusinessMenuCategoryList = async () => {
    const response = await adminApi.get('/Business/BusinesMenuCategoryList');
    return response.data.data;
};

// Get All Business
export const getAllBusinessList = async () => {
    const response = await adminApi.get('/Business/GetBusinessList');
    return response.data;
};

// Get Business Details By Id
export const getBusinessDetailsById = async (id: string) => {
    const response = await adminApi.get(`/Business/GetBussinessById?businessId=${id}`);
    return response.data.data;
};


// Update Business
export const updateBusiness = async (data: any) => {
    const response = await adminApi.post('/Business/UpdateBusiness', data);
    return response.data;
};

// Get All Events
export const getAllEventList = async () => {
    const response = await adminApi.get('/Business/GetEventList');
    return response.data.data;
};

// Add Event
export const createEvent = async (eventData: any) => {
    const response = await adminApi.post('/Business/CreateEvent', eventData);
    return response.data;
};

// Get Events Details By Id
export const getEventDetailsById = async (id: string) => {
    const response = await adminApi.get(`/Business/GetEventById?id=${id}`);
    return response.data;
};

// Update Business
export const updateEvent = async (data: any) => {
    const response = await adminApi.post('/Business/UpdateEvent', data);
    return response.data;
};

// get Event Feature
export const getEventFeatureList = async () => {
    const response = await adminApi.get('/Business/GetEventFeatureList');
    return response.data;
};

export const CreateReview = async (data: any) => {
    const response = await adminApi.post('/Business/CreateReview', data);
    return response.data;
};


// Get Events Details By Id
export const getReview = async (businessId: string) => {
    const response = await adminApi.get(`/Business/GetReviewListByBusienssId?businessId=${businessId}`);
    return response.data;
};
// get Master Bussiness Category List
export const getEventCategoryList = async () => {
    const response = await adminApi.get('/Master/GetEventCategoryList');
    return response.data;
};

// Get All Query List
export const getAllQueryList = async () => {
    const response = await adminApi.get('/Business/GetEnquiryList');
    return response.data.data;
};



// Export services
const adminServices = {
    createBusiness,
    getBusinessFeatureList,
    getAllBusinessList,
    getBusinessMenuCategoryList,
    getBusinessDetailsById,
    updateBusiness,
    getAllEventList,
    createEvent,
    getEventDetailsById,
    updateEvent,
    getEventFeatureList,
    getEventCategoryList,
    getAllQueryList

};

export default adminServices;

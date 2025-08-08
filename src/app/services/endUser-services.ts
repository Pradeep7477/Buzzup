import axios from 'axios';


export const endUserApi = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

endUserApi.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// ----------- User End APIs -----------


// Get Trending Home Data List
export const getTrendingHomeDataList = async (latitudeId: string, longitudeId: string) => {
    const response = await endUserApi.get(`/Business/GetTrendingBusinesslist?longitude=${longitudeId}&latitude=${latitudeId}`);
    return response.data.data;
};

export const getTrendingHomeEventDataList = async (latitudeId: string, longitudeId: string) => {
    const response = await endUserApi.get(`/Business/GetTrandingEventList?longitude=${longitudeId}&latitude=${latitudeId}`);
    return response.data.data;
};

// Get Trending Home Data List
export const getEventDetailsById = async (eventId: string) => {
    const response = await endUserApi.get(`/Business/GetEventById?id=${eventId}`);
    return response.data.data;
};

export const getSimilarEventByCategoryId = async (eventCategoryId: string) => {
    const response = await endUserApi.get(`/Business/GetSimillarEventList?eventCategoryId=${eventCategoryId}`);
    return response.data.data;
};

// Get All Business
export const getAllBusinessList = async () => {
    const response = await endUserApi.get('/Business/GetBusinessList');
    return response.data;
};

export const compareBusiness = async (businessIds: string[]) => {
    const queryString = businessIds.map(id => `businessIds=${encodeURIComponent(id)}`).join('&');
    const response = await endUserApi.get(`/Business/CompareBusiness?${queryString}`);
    return response.data;
};


export const getBusinessesAdvancedFilter = async (filterParams: {
    latitude: any;
    longitude: any;
    minDistanceKm: any;
    maxDistanceKm: any;
    minPrice: any;
    maxPrice: any;
    pageNumber: number;
}) => {
    try {
        const response = await endUserApi.get('/Business/GetBusinessesAdvanced/advanced-filter', {
            params: filterParams
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching advanced filtered businesses:', error);
        throw error;
    }
};


const endUserServices = {
    getTrendingHomeDataList,
    getTrendingHomeEventDataList,
    getEventDetailsById,
    getAllBusinessList,
    compareBusiness,
};

export default endUserServices;

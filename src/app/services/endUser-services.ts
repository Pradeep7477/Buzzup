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

export const GetEventMetaList = async () => {
    const response = await endUserApi.get(`/Business/GetEventMetaList`);
    return response.data.data;
};


export const GetBusinessMetaList = async () => {
    const response = await endUserApi.get(`/Business/GetBusinessMetaList`);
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

// Get Busiess Feature
export const getBusinessFeatureList = async () => {
    const response = await endUserApi.get('/Business/GetBusinessFeatureList');
    return response.data;
};

// get Bussiness Category List
export const getBusinessCategoryList = async () => {
    const response = await endUserApi.get('/Business/GetCategoryList');
    return response.data;
};

export const CreateUserActivityLog = async (activity: any) => {
    const response = await endUserApi.post('/ActivityLog/CreateUserActivityLog', activity);
    return response.data;
};



export const getBusinessesListByAdvancedFilter = async (filters: Record<string, any>) => {
    try {
        const queryString = Object.entries(filters)
            .flatMap(([key, value]) => {
                if (Array.isArray(value)) {
                    return value.map(v => `${encodeURIComponent(key)}=${encodeURIComponent(v)}`);
                }
                if (value !== undefined && value !== null && value !== '') {
                    return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
                }
                return [];
            })
            .join('&');

        const response = await endUserApi.get(`/Business/GetBusinessesAdvanced/advanced-filter?${queryString}`);
        return response.data;

    } catch (error) {
        console.error('Error fetching advanced filtered businesses:', error);
        throw error;
    }
};
// Update Business
export const AddQuery = async (data: any) => {
    const response = await endUserApi.post('/Business/CreateEnquiry', data);
    return response.data;
};

export const subscribeEmail = async (email: string) => {
    const response = await endUserApi.post(`/Business/CreateSubscribe?email=${email}`);
    return response.data;
};
export const getAllPublishBusinessList = async (statusId = '689d928e565cdc39febdff0f') => {
    const response = await endUserApi.get(`/Business/GetBusinessListByStatusId?statusId=${statusId}`);
    return response.data;
};

// More Event List Near Me List
export const moreEventListNearMe = async (data: any) => {
    const response = await endUserApi.post(`/Business/GetEventsListExplore`, data);
    return response.data;
};

const endUserServices = {
    getTrendingHomeDataList,
    getTrendingHomeEventDataList,
    getEventDetailsById,
    getAllBusinessList,
    compareBusiness,
    getBusinessCategoryList,
    getBusinessFeatureList,
    getBusinessesListByAdvancedFilter,
    AddQuery,
    subscribeEmail,
    getAllPublishBusinessList,
    GetEventMetaList,
    GetBusinessMetaList,
    moreEventListNearMe
};

export default endUserServices;

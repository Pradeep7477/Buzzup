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
    const response = await endUserApi.get(`/Event/GetTrandingEventList?longitude=${longitudeId}&latitude=${latitudeId}`);
    return response.data.data;
};

export const getTrendingCoupons = async (latitudeId: string, longitudeId: string) => {
    const response = await endUserApi.get(`/Coupon/GetCouponPublishList?longitude=${longitudeId}&latitude=${latitudeId}`);
    return response.data.data;
};

// Get Trending Home Data List
export const getEventDetailsById = async (eventId: string) => {
    const response = await endUserApi.get(`/Event/GetEventById?id=${eventId}`);
    return response.data.data;
};

export const getSimilarEventByCategoryId = async (eventCategoryId: string) => {
    const response = await endUserApi.get(`/Event/GetSimillarEventList?eventCategoryId=${eventCategoryId}`);
    return response.data.data;
};

export const GetEventMetaList = async () => {
    const response = await endUserApi.get(`/Event/GetEventMetaList`);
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
    const response = await endUserApi.get('/Master/GetBusinessFeatureList');
    return response.data;
};

// get Bussiness Category List
export const getBusinessCategoryList = async () => {
    const response = await endUserApi.get('/Master/GetCategoryList');
    return response.data;
};

export const CreateUserActivityLog = async (activity: any) => {
    const response = await endUserApi.post('/ActivityLog/CreateUserActivityLog', activity);
    return response.data;
};



export const getBusinessesListByAdvancedFilter = async (filters: Record<string, any>) => {
    try {
        // Ensure default structure (optional but good for safety)
        const payload = {
            name: filters.name ?? null,
            categoryId: filters.categoryId ?? null,
            rating: filters.rating ?? null,
            features: filters.features ?? null,
            latitude: filters.latitude ?? null,
            longitude: filters.longitude ?? null,
            minDistanceKm: filters.minDistanceKm ?? null,
            maxDistanceKm: filters.maxDistanceKm ?? null,
            minPrice: filters.minPrice ?? null,
            maxPrice: filters.maxPrice ?? null,
            pageNumber: filters.pageNumber ?? 1
        };

        const response = await endUserApi.post(`/Business/GetBusinessesAdvanced/advanced-filter`, payload);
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

export const subscribeEmail = async (data: any) => {
    const response = await endUserApi.post(`/Business/CreateSubscribe`, data);
    return response.data;
};
export const getAllPublishBusinessList = async (statusId = '689d928e565cdc39febdff0f') => {
    const response = await endUserApi.get(`/Business/GetBusinessListByStatusId?statusId=${statusId}`);
    return response.data;
};

// More Event List Near Me List
export const moreEventListNearMe = async (data: any) => {
    const response = await endUserApi.post(`/Event/GetEventsListExplore`, data);
    return response.data;
};

// More Available Coupons Near Me available List
export const AllAvilableCouponList = async (latitude: number, longitude: number) => {
    const response = await endUserApi.get(`/Coupon/GetAvailableCoupons/available`, {
        params: {
            latitude,
            longitude,
        },
    });

    return response.data;
};



// Claim Coupon By User
export const ClaimCouponByUser = async (data: any) => {
    const response = await endUserApi.post(`/Coupon/ClaimCoupon/claim`, data)
    return response.data;
};

export const GetAvailableCoupons = async () => {
    const response = await endUserApi.get(`/Coupon/GetAvailableCoupons/available`);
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
    moreEventListNearMe,
    getTrendingCoupons,
    AllAvilableCouponList,
    ClaimCouponByUser
};

export default endUserServices;

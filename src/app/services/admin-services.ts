import axiosInstance from "./axios-Instance";

// ----------- Admin APIs -----------

// Add Business
export const createBusiness = async (businessData: any) => {
    const response = await axiosInstance.post('/Business/CreateBusiness', businessData);
    return response.data;
};

// Get Busiess Feature
export const getBusinessFeatureList = async () => {
    const response = await axiosInstance.get('/Business/GetBusinessFeatureList');
    return response.data.data;
};

// get Bussiness Category List
export const getBusinessCategoryList = async () => {
    const response = await axiosInstance.get('/Business/GetCategoryList');
    return response.data.data;
};

// get Master Menu Category List
export const getBusinessMenuCategoryList = async () => {
    const response = await axiosInstance.get('/Business/BusinesMenuCategoryList');
    return response.data.data;
};

// Get All Business
export const getAllBusinessList = async (pageNumber = 1, pageSize = 10) => {
    const response = await axiosInstance.get(
        `/Business/GetBusinessList?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return response.data.data;
};


// Get Business Details By Id
export const getBusinessDetailsById = async (id: string) => {
    const response = await axiosInstance.get(`/Business/GetBussinessById?businessId=${id}`);
    return response.data.data;
};


// Update Business
export const updateBusiness = async (data: any) => {
    const response = await axiosInstance.post('/Business/UpdateBusiness', data);
    return response.data;
};

// Get All Events
// Get Business List with pagination
export const getAllEventList = async (pageNumber: number = 1, pageSize: number = 10) => {
    const response = await axiosInstance.get(`/Business/GetEventList?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return response.data; // keep full data, not just .data.data
};

// Add Event
export const createEvent = async (eventData: any) => {
    const response = await axiosInstance.post('/Business/CreateEvent', eventData);
    return response.data;
};

// Get Events Details By Id
export const getEventDetailsById = async (id: string) => {
    const response = await axiosInstance.get(`/Business/GetEventById?id=${id}`);
    return response.data;
};

// Update Business
export const updateEvent = async (data: any) => {
    const response = await axiosInstance.post('/Business/UpdateEvent', data);
    return response.data;
};

// get Event Feature
export const getEventFeatureList = async () => {
    const response = await axiosInstance.get('/Business/GetEventFeatureList');
    return response.data;
};

export const CreateReview = async (data: any) => {
    const response = await axiosInstance.post('/Business/CreateReview', data);
    return response.data;
};
export const CreateReviewReply = async (data: any) => {
    const response = await axiosInstance.post('/Business/CreateReviewReply', data);
    return response.data;
};


// Get Events Details By Id
export const getReview = async (businessId: string) => {
    const response = await axiosInstance.get(`/Business/GetReviewListByBusienssId?businessId=${businessId}`);
    return response.data;
};
// get Master Bussiness Category List
export const getEventCategoryList = async () => {
    const response = await axiosInstance.get('/Master/GetEventCategoryList');
    return response.data;
};

// Get All Query List
export const getAllQueryList = async () => {
    const response = await axiosInstance.get('/Business/GetEnquiryList');
    return response.data.data;
};

// Get All Business and Admin Status List
export const GetBusinessStatusList = async () => {
    const response = await axiosInstance.get('/Master/GetBusinessStatusList');
    return response.data.data;
};

// Get All Event and Admin Status List
export const GetEventStatusList = async () => {
    const response = await axiosInstance.get('/Master/GetEventStatusList');
    return response.data.data;
};

//Post Change status  Business and admin listing 
export const UpdateBusinessStatus = async (businessId: string, statusId: string) => {
    const response = await axiosInstance.post(`/Business/UpdateBusinessStatus?businessId=${businessId}&statusId=${statusId}`);
    return response.data;
};
// Get All Subscriber List
export const SubscriberList = async () => {
    const response = await axiosInstance.get('/Business/GetSubscribeList');
    return response.data;
};
//Post Change status  event  and admin listing 
export const UpdateEventStatus = async (businessId: string, statusId: string) => {
    const response = await axiosInstance.post(`/Business/UpdateEventStatus?eventStatusId=${businessId}&EventId=${statusId}`);
    return response.data;
};

export const CreateFavourite = async (data: any) => {
    const response = await axiosInstance.post('/Business/CreateFavourite', data);
    return response.data
}

export const GetfavouriteListByUserId = async () => {
    const response = await axiosInstance.get('/Business/GetfavouriteListByUserId');
    return response.data
}
export const GetActiveUsers = async () => {
    const response = await axiosInstance.get('User/GetActiveUsers');
    return response.data
}

export const GetInActiveUsers = async () => {
    const response = await axiosInstance.get('User/GetInActiveUsers');
    return response.data
}

// export const DeactivateUser = async (userId: string) => {
//     const response = await axiosInstance.post(`/User/DeactivateUser?userId=${userId}`);
//     return response.data;
// };

export const UpdateUserStatus = async (userId: string, isActive: boolean) => {
    const response = await axiosInstance.post(`/User/UpdatUserStatus?isActive=${isActive}&userId=${userId}`);
    return response.data;
};

// Add Coupons On Business
export const AddCouponOnBusiness = async (data: any) => {
    const response = await axiosInstance.post('/Business/CreateCoupon', data);
    return response.data;
};

// Coupons List
export const allCouponList = async () => {
    const response = await axiosInstance.get('/Business/GetCouponList');
    return response.data;
};

// Update Coupon Status
export const updateCouponStatus = async (CouponId: string, StatusId: string) => {
    const response = await axiosInstance.post(`/Business/UpdateBusinessCouponStatus?CouponId=${CouponId}&StatusId=${StatusId}`);
    return response.data;
};

// Get Coupon Details By Id
export const getCouponDetailsById = async (couponid: string) => {
    const response = await axiosInstance.get(`/Business/GetCouponDetailsById?CouponId=${couponid}`);
    return response.data.data;
};

// Update Coupons On Business
export const updateCouponOnBusiness = async (data: any) => {
    const response = await axiosInstance.post('/Business/UpdateCouponDetail', data);
    return response.data;
};


export const GetBusinessClaimStatusList = async () => {
    const response = await axiosInstance.get('/Master/GetBusinessClaimStatusList');
    return response.data.data;
};
export const GetClaimBusinessList = async () => {
    const response = await axiosInstance.get('/Business/GetClaimBusinessList');
    return response.data.data;
};

//for business list status update like delete , reject, approve 
export const ProcessBusinessClaims = async (claimId: string, claimStatusId: string) => {
    const response = await axiosInstance.post(`/Business/ProcessBusinessClaims?businessClaimId=${claimId}&businesClaimStatusId=${claimStatusId}`);
    return response.data;
};

//for business Update Changes In Publish Business
export const UpdateChangesInPublishBusiness = async (data: any) => {
    const response = await axiosInstance.post(`/ChangeRequest/CreateBusinessChangeRequest`, data);
    return response.data;
};

// const GetChangeBusinessRequestList = async () => {
//     const response = await axiosInstance.get(`ChangeRequest/GetChangeBusinessRequestList`);
//     return response.data;
// }

const GetBusinessChangeRequestStatusList = async () => {
    const response = await axiosInstance.get(`Master/GetBusinessChangeRequestStatusList`);
    return response.data;
}

export const GetChangeBusinessRequestList = async (pageNumber: number = 1, pageSize: number = 10) => {
    const response = await axiosInstance.get(
        `/ChangeRequest/GetChangeBusinessRequestList?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return response.data; // keep full data, not just .data.data
};


const ApplyOrRejectBusinessChange = async (statusId: string, businessId: string, businessReqId: string) => {
    const response = await axiosInstance.post(`/ChangeRequest/ApplyOrRejectBusinessChange?statusId=${statusId}&businessId=${businessId}&businessReqId=${businessReqId}`);
    return response.data;
};


export const GetBusinessChangeRequestDetailsById = async (Id: string) => {
    const response = await axiosInstance.get(`/ChangeRequest/GetBusinessChangeRequestDetailById?busienssRequestId=${Id}`);
    return response.data;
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
    getAllQueryList,
    SubscriberList,
    CreateFavourite,
    GetfavouriteListByUserId,
    GetActiveUsers,
    GetInActiveUsers,
    UpdateUserStatus,
    AddCouponOnBusiness,
    allCouponList,
    GetBusinessClaimStatusList,
    getCouponDetailsById,
    updateCouponOnBusiness,
    UpdateChangesInPublishBusiness,
    GetChangeBusinessRequestList,
    GetBusinessChangeRequestStatusList,
    ApplyOrRejectBusinessChange,
    GetBusinessChangeRequestDetailsById


};

export default adminServices;

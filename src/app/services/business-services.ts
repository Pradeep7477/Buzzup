import axiosInstance from "./axios-Instance";




const getBusinessById = async (businessId: string) => {
  const response = await axiosInstance.get(`/Business/GetBussinessById`, {
    params: { businessId },
  });
  return response.data.data;
};

// Get Business List with pagination
export const getBusinessList = async (pageNumber: number = 1, pageSize: number = 10) => {
  const response = await axiosInstance.get(
    `/Business/GetBusinessList?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
  return response.data; // keep full data, not just .data.data
};


const GetMatchingBusinessList = async (id: number) => {
  const response = await axiosInstance.get(`/Business/GetMatchingBusinessList?businessTypeId=${id}`);
  return response.data.data;
}

const GetAllActiveBusinessCount = async () => {
  const response = await axiosInstance.get(`DashBoard/GetAllActiveBusinessCount`);
  return response.data;
}
const GetAllActiveEventCount = async () => {
  const response = await axiosInstance.get(`DashBoard/GetAllActiveEventCount`);
  return response.data;
}
const GetRecentCreateUserCount = async () => {
  const response = await axiosInstance.get(`DashBoard/GetRecentCreateUserCount`);
  return response.data;
}
const GetAllActiveCouponCount = async () => {
  const response = await axiosInstance.get(`DashBoard/GetAllActiveCouponCount`);
  return response.data;
}

const GetDashboardStats = async () => {
  const response = await axiosInstance.get(`DashBoard/GetDashboardStats`);
  return response.data;
}

const GetReviewListCurntUserBusiness = async () => {
  const response = await axiosInstance.get(`DashBoard/GetReviewListCurntUserBusiness`);
  return response.data;
}

const GetRecentCreateUserList = async () => {
  const response = await axiosInstance.get(`DashBoard/GetRecentCreateUserList`);
  return response.data;
}

const GetBusinessMetaList = async () => {
  const response = await axiosInstance.get('Business/GetBusinessIsClaimed');
  return response.data;
}

const CreateBusinessClaim = async (claimDataObj: any) => {
  const response = await axiosInstance.post('Business/CreateBusinessClaim', claimDataObj);
  return response.data;
}

const GetReviewListByUser = async () => {
  const response = await axiosInstance.get('Business/GetReviewListByUser');
  return response.data;
}



// Export all functions in one line
export {
  getBusinessById,

  GetMatchingBusinessList,
  GetAllActiveCouponCount,
  GetRecentCreateUserCount,
  GetAllActiveEventCount,
  GetAllActiveBusinessCount,
  GetDashboardStats,
  GetReviewListCurntUserBusiness,
  GetRecentCreateUserList,
  GetBusinessMetaList,
  CreateBusinessClaim,
  GetReviewListByUser

};

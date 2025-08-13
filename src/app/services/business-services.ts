import axiosInstance from "./axios-Instance";




const getBusinessById = async (businessId: string) => {
  const response = await axiosInstance.get(`/Business/GetBussinessById`, {
    params: { businessId },
  });
  return response.data.data;
};

const getBusinessList = async () => {
  const response = await axiosInstance.get(`/Business/GetBusinessList`);
  return response.data.data;
};

const GetMatchingBusinessList = async (id: number) => {
  const response = await axiosInstance.get(`/Business/GetMatchingBusinessList?businessTypeId=${id}`);
    return response.data.data;
}

// Export all functions in one line
export {
  getBusinessById,
  getBusinessList,
  GetMatchingBusinessList
};

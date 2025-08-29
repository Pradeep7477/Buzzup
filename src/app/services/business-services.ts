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

// Export all functions in one line
export {
  getBusinessById,
  
  GetMatchingBusinessList
};

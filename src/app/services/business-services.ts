import axios from "axios";


const businessApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const getBusinessById = async (businessId: string) => {
  const response = await businessApi.get(`/Business/GetBussinessById`, {
    params: { businessId },
  });
  return response.data.data;
};

const getBusinessList = async () => {
  const response = await businessApi.get(`/Business/GetBusinessList`);
  return response.data.data;
};

const GetMatchingBusinessList = async (id: number) => {
  const response = await businessApi.get(`/Business/GetMatchingBusinessList?businessTypeId=${id}`);
    return response.data.data;
}

// Export all functions in one line
export {
  getBusinessById,
  getBusinessList,
  GetMatchingBusinessList
};

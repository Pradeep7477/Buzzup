import axios from "axios";

const BASE_URL = 'https://chugcartapi-dev.azurewebsites.net/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const getBusinessById = async (businessId: string) => {
  const response = await axios.get(`${BASE_URL}/Business/GetBussinessById`, {
    params: { businessId },
  });
  return response.data.data;
};

const getBusinessList = async () => {
  const response = await axios.get(`${BASE_URL}/Business/GetBusinessList`);
  return response.data.data;
};

// Export all functions in one line
export {
  getBusinessById,
  getBusinessList
};

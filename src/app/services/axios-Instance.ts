import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('authToken');
            if (token) {
                config.headers = config.headers || {};
                config.headers['Authorization'] = `Bearer ${token}`;
            } else {
                console.warn('No token found in localStorage');
            }
        } else {
            console.warn('Running on server side - token not available');
        }
        
        return config;
    },
    (error) => {
        console.error('Request interceptor error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error('Status:', error.response?.status);
        console.error('URL:', error.config?.url);
        console.error('Method:', error.config?.method?.toUpperCase());
        console.error('Request Headers:', error.config?.headers);
        console.error('Response Data:', error.response?.data);
        
        if (error.response?.status === 401) {
            console.error('Unauthorized access - Token might be invalid or expired');
        
            if (typeof window !== 'undefined') {
                localStorage.removeItem('authToken');
                
            }
        }
        
        return Promise.reject(error);
    }
);

export default axiosInstance;
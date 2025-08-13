// services/axios-Instance.ts
import axios from 'axios';

// Create Axios instance
const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
    timeout: 10000, // 10 seconds timeout
    headers: {
        'Content-Type': 'application/json',
    }
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        console.log('=== Axios Request Interceptor ===');
        console.log('URL:', config.url);
        console.log('Method:', config.method?.toUpperCase());
        
        // Only run this on the client side
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('authToken');
            if (token) {
                console.log('Token found:', token.substring(0, 20) + '...');
                
                // Set authorization header using proper axios method
                config.headers = config.headers || {};
                config.headers['Authorization'] = `Bearer ${token}`;
                console.log('Authorization header set:', config.headers['Authorization']?.substring(0, 30) + '...');
            } else {
                console.warn('No token found in localStorage');
            }
        } else {
            console.warn('Running on server side - token not available');
        }
        
        console.log('Final headers:', config.headers ? Object.keys(config.headers) : 'No headers');
        console.log('=== End Request Interceptor ===');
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
        console.log('✅ Success Response:', response.status, response.config.url);
        return response;
    },
    (error) => {
        console.error('=== Axios Response Error ===');
        console.error('Status:', error.response?.status);
        console.error('URL:', error.config?.url);
        console.error('Method:', error.config?.method?.toUpperCase());
        console.error('Request Headers:', error.config?.headers);
        console.error('Response Data:', error.response?.data);
        console.error('=== End Response Error ===');
        
        if (error.response?.status === 401) {
            console.error('🚨 Unauthorized access - Token might be invalid or expired');
            
            // Clear invalid token
            if (typeof window !== 'undefined') {
                localStorage.removeItem('authToken');
                console.log('Token removed from localStorage');
                
                // Optional: Redirect to login
                // window.location.href = '/login';
            }
        }
        
        return Promise.reject(error);
    }
);

export default axiosInstance;
import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';
import { useAuthStore } from "~/store/account";

export const BASE_URL = process.env.API_BASE_URL;

const getAccessToken = () => {
    const authStore = useAuthStore();
    return authStore.access_token;
};

// Centralized error handling function
const handleRequest = async (config: AxiosRequestConfig) => {
    config.headers = config.headers || {};

    // Dynamically set Content-Type header based on the body
    if (config.data) {
        if (config.data instanceof FormData) {
            // Let Axios handle FormData content type automatically
            delete config.headers?.['Content-Type']; // Ensure no Content-Type override
        } else {
            // Set Content-Type to application/json for regular objects
            config.headers = {
                ...config.headers,
                'Content-Type': 'application/json',
            };
            // Stringify the body if not already a string
            if (typeof config.data !== 'string') {
                config.data = JSON.stringify(config.data);
            }
        }
    }

    // Set Authorization header with access token
    const access_token = getAccessToken();
    if (access_token) {
        config.headers.Authorization = `Bearer ${access_token}`;
    }

    try {
        const response = await axios(config);
        return response;
    } catch (error: any) {
        // console.error(`Request failed: ${config.method?.toUpperCase()} ${config.url}`, error.response?.data || error.message);

        throw {
            message: error.response?.data?.message || error.message,
            status: error.response?.status || 500,
            data: error.response?.data || null,
        };
    }
};

// Unified apiRequest object with HTTP methods
export const apiRequest = {
    get: (url: string, params?: any) => {
        const config: AxiosRequestConfig = {
            method: 'GET',
            url: `${BASE_URL}${url}`,
            params,
        };
        return handleRequest(config);
    },

    post: (url: string, data?: any) => {
        const config: AxiosRequestConfig = {
            method: 'POST',
            url: `${BASE_URL}${url}`,
            data,
        };
        return handleRequest(config);
    },

    put: (url: string, data?: any) => {
        const config: AxiosRequestConfig = {
            method: 'PUT',
            url: `${BASE_URL}${url}`,
            data,
        };
        return handleRequest(config);
    },

    delete: (url: string, data?: any) => {
        const config: AxiosRequestConfig = {
            method: 'DELETE',
            url: `${BASE_URL}${url}`,
            data,
        };
        return handleRequest(config);
    },
};

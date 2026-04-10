import { apiRequest } from "~/helpers/api-client";
import { useAuthStore, type UserData } from "~/store/account";

export const authMethods = {
    register: async (data: any) => {
        try {
            return await apiRequest.post('/register', data);
        } catch (error) {
            return error;
        }
    },
    login: async (data: any) => {
        try {
            const response = await apiRequest.post('/login', data);
            const result: UserData = response.data;

            // Set user data in the store
            const authStore = useAuthStore();
            authStore.setUserData(result);

            return result;
        } catch (error) {
            // console.error('Login failed:', error);
            throw error;
        }
    },
    tutorLogin: async (data: any) => {
        try {
            const response = await apiRequest.post('/tutor-login', data);
            const result: UserData = response.data;

            // Set user data in the store
            const authStore = useAuthStore();
            authStore.setUserData(result);

            return result;
        } catch (error) {
            throw error;
        }
    },
    forgotPassword: async (email: string) => {
        try {
            return apiRequest.post('/reset-request/', { email: email });
        } catch (error) {
            return error;
        }
    },
    verifyOTP: async (data: any) => {
        try {
            return apiRequest.post('/verify-reset-otp/', data);
        } catch (error) {
            return error;
        }
    },
    resetPassword: async (data: any) => {
        try {
            return apiRequest.post('/reset-password/', data);
        } catch (error) {
            return error;
        }
    },
    sendConfirmationEmail: async (email: string) => {
        try {
            return await apiRequest.post('/send-confirmation-email', { email });
        } catch (error) {
            console.warn("Backend endpoint for sending confirmation email not implemented.", error);
            return error;
        }
    }
}
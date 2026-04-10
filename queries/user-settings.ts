import { apiRequest } from "~/helpers/api-client";
// TODO: IMPLEMENT

export const settingsApiMethods = {
    updateProfile: async (profileData: {
        firstName: string;
        lastName: string;
        phoneNumber: string;
        whatsappNumber: string;
    }) => {
        return await apiRequest.put('/api/user/profile', profileData);
    },

    changePassword: async (passwordData: {
        currentPassword: string;
        newPassword: string;
    }) => {
        return await apiRequest.post('/api/user/change-password', passwordData);
    },

    sendPasswordResetLink: async (email: string) => {
        return await apiRequest.post('/api/user/reset-password-request', { email });
    },

    saveNotificationSettings: async (settings: {
        preferences: Record<string, boolean>;
        additionalEmails: string[];
    }) => {
        return await apiRequest.put('/api/user/notification-settings', settings);
    },

    saveUserPreferences: async (preferences: {
        theme: string;
        language: string;
        timezone: string;
    }) => {
        return await apiRequest.put('/api/user/preferences', preferences);
    },

    getUserSettings: async () => {
        return await apiRequest.get('/api/user/settings');
    }
};
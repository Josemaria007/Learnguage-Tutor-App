import { defineStore } from 'pinia';
import { settingsApiMethods } from '~/queries/user-settings';
import type { AxiosResponse } from "axios";
// TODO: IMPLEMENT

export interface NotificationSettings {
    courseReminders: boolean;
    newContentAlerts: boolean;
    paymentConfirmations: boolean;
    marketingUpdates: boolean;
    additionalEmails: string[];
}

export interface UserPreferences {
    theme: string;
    language: string;
    timezone: string;
}

export const useSettingsStore = defineStore('settings', () => {
    // Notification Settings
    const notificationSettings = ref<NotificationSettings>({
        courseReminders: true,
        newContentAlerts: true,
        paymentConfirmations: true,
        marketingUpdates: false,
        additionalEmails: []
    });

    // User Preferences
    const userPreferences = ref<UserPreferences>({
        theme: 'system',
        language: 'en',
        timezone: 'UTC'
    });

    // Fetch user settings
    const fetchUserSettings = async () => {
        try {
            const response: AxiosResponse = await settingsApiMethods.getUserSettings();
            if (response.status === 200) {
                if (response.data.notificationSettings) {
                    notificationSettings.value = response.data.notificationSettings;
                }

                if (response.data.preferences) {
                    userPreferences.value = response.data.preferences;
                }
            }
        } catch (error) {
            console.error("Error fetching user settings:", error);
        }
    };

    // Update notification settings
    const updateNotificationSettings = async (settings: NotificationSettings) => {
        try {
            const response: AxiosResponse = await settingsApiMethods.saveNotificationSettings({
                preferences: {
                    courseReminders: settings.courseReminders,
                    newContentAlerts: settings.newContentAlerts,
                    paymentConfirmations: settings.paymentConfirmations,
                    marketingUpdates: settings.marketingUpdates
                },
                additionalEmails: settings.additionalEmails
            });

            if (response.status === 200) {
                notificationSettings.value = settings;
                return true;
            }
            return false;
        } catch (error) {
            console.error("Error updating notification settings:", error);
            return false;
        }
    };

    // Update user preferences
    const updateUserPreferences = async (preferences: UserPreferences) => {
        try {
            const response: AxiosResponse = await settingsApiMethods.saveUserPreferences(preferences);

            if (response.status === 200) {
                userPreferences.value = preferences;
                return true;
            }
            return false;
        } catch (error) {
            console.error("Error updating user preferences:", error);
            return false;
        }
    };

    return {
        notificationSettings,
        userPreferences,
        fetchUserSettings,
        updateNotificationSettings,
        updateUserPreferences
    };
}, {
    persist: {
        key: 'user-settings',
    },
});
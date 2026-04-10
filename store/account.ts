import { defineStore } from 'pinia';
import type { AxiosResponse } from "axios";
import { apiMethods } from "~/queries/class-info";
import { getCountryCodeFromIPAddress } from "~/functions/ip_handler";

export interface UserData {
    username: string | null;
    first_name: string | null;
    last_name: string | null;
    email: string | null;
    phone_number: string | null;
    whatsapp_number: string | null;
    access_token: string | null;
    refresh_token: string | null;
    date_joined: string | null;
    referral_code: string | null;
}


export const useAuthStore = defineStore('auth', () => {
    const isAuthenticated = ref(false);
    const username = ref<string | null>(null);
    const first_name = ref<string | null>(null);
    const last_name = ref<string | null>(null);
    const email = ref<string | null>(null);
    const phone_number = ref<string | null>(null);
    const whatsapp_number = ref<string | null>(null);
    const access_token = ref<string | null>(null);
    const refresh_token = ref<string | null>(null);
    const date_joined = ref<string | null>(null);
    const referral_code = ref<string | null>(null);

    // Function to set user data after login
    const setUserData = (data: UserData) => {
        isAuthenticated.value = true;
        username.value = data.username;
        first_name.value = data.first_name;
        last_name.value = data.last_name;
        email.value = data.email;
        phone_number.value = data.phone_number;
        whatsapp_number.value = data.whatsapp_number;
        access_token.value = data.access_token;
        refresh_token.value = data.refresh_token;
        date_joined.value = data.date_joined;
        referral_code.value = data.referral_code;
    };

    // Function to clear user data (e.g., on logout)
    const clearUserData = () => {
        isAuthenticated.value = false;
        username.value = null;
        first_name.value = null;
        last_name.value = null;
        email.value = null;
        phone_number.value = null;
        whatsapp_number.value = null;
        access_token.value = null;
        refresh_token.value = null;
        date_joined.value = null;
        referral_code.value = null;
    };
    
    // Function to check if user is a tutor (temporary implementation)
    const isTutor = () => {
        // TODO: Replace with actual tutor check
        // For now, we'll return true if user is authenticated
        return isAuthenticated.value;
    };

    return {
        isAuthenticated,
        username,
        first_name,
        last_name,
        email,
        phone_number,
        whatsapp_number,
        access_token,
        refresh_token,
        date_joined,
        referral_code,
        setUserData,
        clearUserData,
        isTutor
    };
}, {
    persist: {
        key: 'auth',
    },
});

export interface ClassInfo {
    identifier: string;
    enrolment_id: number;
    slug: string;
    paid: boolean;
    student_count: number;
    class_type: string;
    user_rating: number | null;
    teacherDetails?: {
        teacherName: string;
        profileUrl: string;
        pricePerHour: number;
        studentSessionInHours: number;
    }
}

export const useClassInfoStore = defineStore('classInfo', () => {
    const classInfo = ref<ClassInfo[]>([]);
    const isError = ref(false);

    const fetchUserClassInfo = async () => {
        const response: AxiosResponse = await apiMethods.getUserClassInfo();

        if (response.status === 200) {
            classInfo.value = response.data;
        } else {
            isError.value = true;
        }
    };

    return {
        classInfo,
        isError,
        fetchUserClassInfo,
    };
})

export const useIpAddressInfo = defineStore('region', () => {
    const region = ref<string | null>(null);

    const fetchRegion = async () => {
        if (!region.value) {
            region.value = await getCountryCodeFromIPAddress();
        }
    }

    const clearRegion = () => region.value = null; //TODO: Review and Remove

    return {
        region,
        fetchRegion,
        clearRegion
    }
});

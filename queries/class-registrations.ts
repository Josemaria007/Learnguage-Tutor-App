import { apiRequest } from "~/helpers/api-client";


export const apiMethods = {
    registerYorubaForAdults: async (data: any) => {
        return apiRequest.post('/register/yoruba-for-adults/', data);
    },

    registerTEF: async (data: any) => {
        return apiRequest.post('/register/tef/', data);
    },

    registerSelfPacedLearning: async (data: any) => {
        return apiRequest.post('/register/self-paced-learning/', data);
    },

    registerIELTS: async (data: any) => {
        return apiRequest.post('/register/ielts/', data);
    },

    registerFrenchForCorporate: async (data: any) => {
        return apiRequest.post('/register/french-for-corporate/', data);
    },

    registerFrenchForAdults: async (data: any) => {
        return apiRequest.post('/register/french-for-adults/', data);
    },

    registerOtherSubjects: async (data: any) => {
        return apiRequest.post('/register/others/', data);
    },
    registerOtherSubjectsWithSelectedTeacher: async (data: any) => {
        return apiRequest.post('/register/others/with-teacher/', data);
    },
    registerTrial: async (data: any) => {
        return apiRequest.post('/register/trial/', data);
    },
    registerSpeakflow: async (data: any) => {
        return apiRequest.post('/register/speakflow/', data);
    },
    validateCoupon: async (code: string) => {
        return apiRequest.post('/payments/coupons/validate/', { code });
    },
};

export const getTutorsBySubject = async (subject: string) => {
    return apiRequest.get(`/get-tutor/subject/${subject}/`);
};

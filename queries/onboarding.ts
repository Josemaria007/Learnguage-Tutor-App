import { apiRequest } from '~/helpers/api-client';

export const onboardingMethods = {
    submitOnboarding: async (data: any) => {
        try {
            return await apiRequest.post('/onboarding/submit/', data);
        } catch (error) {
            throw error;
        }
    },
};

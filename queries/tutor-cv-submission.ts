import { apiRequest } from "~/helpers/api-client";

export const jobCvSubmission = async (data: any) => {
    return apiRequest.post('/job/cv/submission/', data);
};

export const tutorCvSubmission = async (data: any) => {
    return apiRequest.post('/become-a-tutor/cv/submission/', data);
};
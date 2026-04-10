import { apiRequest } from "~/helpers/api-client";

export const getQuizQuestions = async (data: any) => {
    return apiRequest.post('/get-quiz-questions/', data);
};
import { apiRequest } from "~/helpers/api-client";
import type { AxiosResponse } from "axios";

export const rateCourse = (
  classKey: string,
  rating: number
): Promise<AxiosResponse> => {
  return apiRequest.post("/rate/", {
    classKey,
    course_id: "",
    rating,
  });
};

export const fetchAverageRatings = (): Promise<AxiosResponse> => {
  return apiRequest.get("/stats/");
};

import { apiRequest } from "~/helpers/api-client";

export const apiMethods = {
    getUserClassInfo: async () => await apiRequest.get(`/class-info/`),
}
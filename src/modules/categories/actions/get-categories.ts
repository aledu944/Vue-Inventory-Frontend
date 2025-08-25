import apiClient from "@/lib/api-client";
import type { GetCategoriesResponse } from "../interfaces/get-categories-response.interface";
import type { PaginationOptions } from "@/interfaces/params-options.interface";


export const getCategories = async (options?: PaginationOptions ) => {
    const { data } = await apiClient.get<GetCategoriesResponse>('/categories', {
        params: options
    })

    return data;
}
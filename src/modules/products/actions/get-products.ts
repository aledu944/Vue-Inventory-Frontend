import apiClient from "@/lib/api-client";
import { handleActionError } from "@/helpers";

import type { PaginationOptions } from "@/interfaces/params-options.interface";
import type { GetProductsResponse } from '../interfaces/get-products-response.interface';

export const getProducts = async (options: PaginationOptions) => {
    try {
        
        const { data } = await apiClient.get<GetProductsResponse>("/products", {
            params: options,
        });

        return data; 

    } catch (error) {
        handleActionError(error);
    }
}
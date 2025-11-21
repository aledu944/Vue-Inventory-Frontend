import type { PaginationOptions } from "@/interfaces/params-options.interface";
import apiClient from "@/lib/api-client";
import { isAxiosError } from "axios";
import type { GetProductsResponse } from "../interfaces/get-products-response.interface";


export const getProducts = async (options?: PaginationOptions) => {
    try {
        const { data } = await apiClient.get<GetProductsResponse>('/products', {
            params: options
        })

        return data;

    } catch (error) {
        if (isAxiosError(error)) {
            throw new Error('Error en la petición');
        }

        throw new Error('Error inesperado, revise la consola');
    }
}
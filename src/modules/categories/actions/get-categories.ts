import apiClient from "@/lib/api-client";
import type { GetCategoriesResponse } from "../interfaces/get-categories-response.interface";
import type { PaginationOptions } from "@/interfaces/params-options.interface";
import { isAxiosError } from "axios";


export const getCategories = async (options?: PaginationOptions ) => {
    try {
        const { data } = await apiClient.get<GetCategoriesResponse>('/categories', {
            params: options
        })
    
        return data;
        
    } catch (error) {
        if( isAxiosError(error) ) {
            throw new Error('Error en la petición');
        }

        throw new Error('Error inesperado, revise la consola');
    }
}
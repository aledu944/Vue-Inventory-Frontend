import apiClient from "@/lib/api-client";
import type { Product } from "../interfaces/product.interface";
import { isAxiosError } from "axios";



interface CreateProductPayload {
    name: string;
    price: string;
    stock: string;
    category_id: string;
    status: boolean;
    description: string;
    image: string;
}


export const createProduct = async (payload: CreateProductPayload) => {
    try {

        const { data } = await apiClient.post<{ product: Product }>('/products', payload);
        return data.product;

    } catch (error) {
        if (isAxiosError(error)) {
            throw new Error(error.response?.data.message || 'Error en la petición');
        }

        throw new Error('Error inesperado, revise la consola');
    }
}
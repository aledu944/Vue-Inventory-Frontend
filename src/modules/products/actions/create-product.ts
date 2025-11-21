import apiClient from "@/lib/api-client";
import { handleActionError } from "@/helpers";
import type { Product } from "../interfaces/product.interface";
import type { CreateProductPayload } from "../interfaces/create-product-payload.interface";




export const createProduct = async (payload: CreateProductPayload) => {
    try {
        
        const { data } = await apiClient.post<{ product: Product }>("/products", payload);

        return data;

    } catch (error) {
        handleActionError(error);
    }


}
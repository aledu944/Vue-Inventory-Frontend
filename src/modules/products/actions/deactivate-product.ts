import { isAxiosError } from "axios"
import apiClient from "@/lib/api-client"
import type { Product } from "../interfaces/product.interface"



export const deactivateProduct = async (productId: string) => {

    try {
        const { data } = await apiClient.patch<{ product: Product }>(`/products/${productId}`, {
            status: false
        })

        return data

    } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.request.data);
            throw new Error('Error al desactivar el producto');
        }
        console.log({error});

        throw new Error('Error inesperado, revise la consola');
    }

}
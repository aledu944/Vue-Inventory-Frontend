import apiClient from "@/lib/api-client"
import { handleActionError } from "@/helpers"
import type { Product } from "../interfaces/product.interface"

export const deactivateProduct = async (productId: string) => {
    try {
        const { data } = await apiClient.patch<{ product: Product }>(`/products/${productId}`, {
            status: false
        })

        return data
    } catch (error) {
        handleActionError(error)
    }
}
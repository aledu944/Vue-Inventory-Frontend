import apiClient from "@/lib/api-client"
import { isAxiosError } from "axios"
import type { Category } from "../interfaces/category.interface"




export const createCategory = async (name: string) => {

    try {
        const { data } = await apiClient.post<{ message: string, category: Category }>('/categories', { name })
        return data
        
    } catch (error) {
        if( isAxiosError(error) ) {
            if( error.response ) {
                throw { error: error.response.data.message || 'Error al crear la categoría' }
            }
        }
        
        throw { error: 'Error al crear la categoría' }
    }
}
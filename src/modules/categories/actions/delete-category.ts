import apiClient from "@/lib/api-client"
import { isAxiosError } from "axios";



export const deleteCategory = async( id: number ) => {

    try {
        const { data } = await apiClient.delete<{ message: string }>(`/categories/${ id }`);
        return data;
        
    } catch (error) {
        if( isAxiosError(error) ) {
            throw new Error( error.response?.data.message || error.message );
        }
        throw new Error('Error no controlado, hable con el administrador');
    }

}
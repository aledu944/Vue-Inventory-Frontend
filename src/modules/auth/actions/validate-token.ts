import apiClient from "@/lib/api-client";
import type { User } from "../interfaces/user.interface";
import { isAxiosError } from "axios";


export const validateToken = async () => {
    try {
       
        const token = localStorage.getItem('VUE_TOKEN');

        if (!token) {
            return {
                data: null,
                message: 'Token invalido',
            };
        }

        const { data } = await apiClient.get<{ user: User }>('/auth/validate-token')

        return {
            data: { 
                user: data.user,
                token,
            },
            message: 'Token valido',
        };


    } catch (error) {
        if( isAxiosError(error) ){
            return {
                data: null,
                message: error.response?.data.message || 'Error al validar el token',
            };
        }

        return {
            data: null,
            message: 'Error al validar el token',
        };
    }

}
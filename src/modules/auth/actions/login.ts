import apiClient from "@/lib/api-client"
import type { LoginResponse } from "../interfaces/login-response.interface";
import { isAxiosError } from "axios";

interface LoginOptions {
    email: string
    password: string
}

export const login = async (credentials: LoginOptions) => {
    try {
        const { data } = await apiClient.post<LoginResponse>("/auth/login", credentials);
        return data;
        
    } catch (error) {
        if( isAxiosError(error) ){
            const message = error.response?.data?.message || "Ocurrio un error al iniciar sesión";
            throw new Error(message);
        }
    }
}
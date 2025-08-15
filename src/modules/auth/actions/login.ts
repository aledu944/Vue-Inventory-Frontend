import apiClient from "@/lib/api-client"

interface LoginOptions {
    email: string
    password: string
}

export const login = async (credentials: LoginOptions) => {
    const { data } = await apiClient.post("/auth/login", credentials);
    return data;
}
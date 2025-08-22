import apiClient from "@/lib/api-client"


export const logout = async () => {
    await apiClient.get('/auth/logout')
}
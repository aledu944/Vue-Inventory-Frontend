import { ref } from "vue";
import router from "@/router";
import { defineStore } from "pinia";

import { login } from "../actions/login";

import type { User } from "../interfaces/user.interface";
import type { AuthStatus } from "../interfaces/auth-status.interface";



export const useAuthStore = defineStore('auth', () => {
    // States
    const user = ref<User | null>(null);
    const token = ref<string | null>(null);
    const authStatus = ref<AuthStatus>('checking');

    // Methods
    const loginUser = async (email: string, password: string) => {
        try {
            
            const response = await login({ email, password });

            if( !response ){
                alert("No se pudo iniciar sesión, intente más tarde");
            }

            if( response ){
                user.value = response.user;
                token.value = response.token;
                authStatus.value = 'authenticated';

                localStorage.setItem('VUE_TOKEN', response.token);
                localStorage.setItem('VUE_USER', JSON.stringify(response.user));

                router.push({ name: 'dashboard' });
            }


        } catch (error) {
            alert(error instanceof Error ? error.message : "Ocurrió un error al iniciar sesión");
        }
    }


    return {
        loginUser,
    }

})
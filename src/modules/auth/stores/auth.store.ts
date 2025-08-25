import { ref } from "vue";
import router from "@/router";
import { defineStore } from "pinia";

import { login } from "../actions/login";

import type { User } from "../interfaces/user.interface";
import type { AuthStatus } from "../interfaces/auth-status.interface";
import { validateToken } from "../actions/validate-token";
import { logout } from "../actions/logout";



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

    const logoutUser = async () => {

        const localToken = localStorage.getItem('VUE_TOKEN');

        if( !token ){
            user.value = null;
            token.value = null;
            authStatus.value = 'unauthenticated';
            router.push({ name: 'login' });
            return;
        }
        
        // TODO: LOGOUT USER FROM API
        await logout();
        
        localStorage.removeItem('VUE_TOKEN');
        localStorage.removeItem('VUE_USER');
        
        user.value = null;
        token.value = null;
        authStatus.value = 'unauthenticated';
    
        router.push({ name: 'login' });
    }

    const checkAuthStatus = async () => {
        try {
            
            const response = await validateToken();

            if( !response.data ){
                logoutUser();
                return false;
            }

            user.value = response.data.user;
            token.value = response.data.token;
            authStatus.value = 'authenticated';

            return true;

        } catch (error) {
            logoutUser();
            return false;
        }
    }


    return {
        // GETTERS
        authStatus,
        
        // METHODS
        loginUser,
        checkAuthStatus,
    }

})
<script lang="ts" setup>
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "../composables/use-login";

const { form, isLoading, isPasswordVisible, onSubmit, togglePasswordVisibility } = useLogin();

</script>


<template>
    <form @submit.prevent="onSubmit" class="border p-8 max-w-sm w-full space-y-4 rounded-lg">
        <h1>Iniciar Sesion</h1>
        
        <div>
            <Label for="email">
                Correo Electrónico
            </Label>
            <Input v-model="form.email" name="email" type="email" placeholder="Ingresa tu correo electronico" />
        </div>

        <div>
            <Label for="password">
                Contraseña
            </Label>
            <div class="flex">
                <Input 
                    v-model="form.password"
                    name="password" 
                    :type="isPasswordVisible ? 'text' : 'password'"
                    placeholder="Ingresa tu contraseña" 
                />
                <Button type="button" class="text-xs" variant="outline" @click="togglePasswordVisibility">
                    {{ isPasswordVisible ? 'Ocultar' : 'Mostrar' }}
                </Button>
            </div>
        </div>

        <Button
            type="submit"
        >
            {{ isLoading ? 'Cargando...' : 'Iniciar Sesión' }}
        </Button>
    </form>
</template>

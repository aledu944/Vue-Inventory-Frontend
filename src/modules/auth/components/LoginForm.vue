<script lang="ts" setup>
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ref } from "vue";
import { login } from "../actions/login";


// CREAR FORMULARIO DE INICIO DE SESION

const form = ref({
    email: '',
    password: '',
});

const isLoading = ref(false);
const isPasswordVisible = ref(false);

const onSubmit = async () => {

    isLoading.value = true;

    if(  !form.value.email || !form.value.password ) {
        alert('Por favor, completa todos los campos.');
        return;
    }

    const response = await login(form.value);

    isLoading.value = false;


};

const togglePasswordVisibility = () => {
    isPasswordVisible.value = !isPasswordVisible.value;
};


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
                    name="password" 
                    :type="isPasswordVisible ? 'text' : 'password'"
                    placeholder="Ingresa tu contraseña" 
                />
                <Button class="text-xs" variant="outline" @click="togglePasswordVisibility">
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

import { ref } from "vue";
import { useAuthStore } from "../stores/auth.store";


export const useLogin = () => {

    const { loginUser } = useAuthStore();
    
    // CREAR FORMULARIO DE INICIO DE SESION
    const form = ref({
        email: '',
        password: '',
    });

    const isLoading = ref(false);
    const isPasswordVisible = ref(false);

    const onSubmit = async () => {

        isLoading.value = true;

        console.log(form.value);

        if (!form.value.email || !form.value.password) {
            isLoading.value = false;
            alert('Por favor, completa todos los campos.');
            return;
        }

        await loginUser(form.value.email, form.value.password);
        
        isLoading.value = false;
    };

    const togglePasswordVisibility = () => {
        isPasswordVisible.value = !isPasswordVisible.value;
    };


    return {
        form,
        isLoading,
        isPasswordVisible,
        onSubmit,
        togglePasswordVisibility
    }

}
import { reactive } from 'vue';
import { toast } from 'vue-sonner';
import { uploadProductImage } from '../actions/upload-product-image';
import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { createProduct } from '../actions/create-product';
import { useRouter } from 'vue-router';




export const useCreateProduct = () => {

    const router = useRouter();
    const queryClient = useQueryClient();

    const form = reactive({
        name: '',
        description: '',
        price: '',
        stock: '',
        category_id: '',
        status: true,
        image: ''
    })


    const { isPending, mutateAsync } = useMutation({
        mutationFn: createProduct,
        onSuccess: (data) => {
            toast.success(`Producto ${data.name} creado con éxito`);
            queryClient.invalidateQueries({ queryKey: ['products'] })
            router.push({ name: 'products' });
        },
        onError: (error: Error) => {
            toast.error(error.message);
        }
    });

    const onSubmit = async (event: Event) => {

        const formData = new FormData(event.currentTarget as HTMLFormElement);
        const image = formData.get('image') as File;

        // UPLOAD IMAGE
        const imageUrl = await uploadProductImage(image);

        if (!imageUrl) {
            toast.error('Error al subir la imagen');
            return;
        }

        form.image = imageUrl;

        await mutateAsync(form)
    }

    return {
        form,
        isPending,
        onSubmit
    }

}
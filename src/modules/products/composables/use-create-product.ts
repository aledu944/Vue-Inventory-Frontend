import { reactive } from "vue"
import { useRouter } from "vue-router"

import { toast } from "vue-sonner"
import { useMutation, useQueryClient } from "@tanstack/vue-query"

import { createProduct } from "../actions/create-product"
import { uploadProductImage } from "../actions/upload-product-image"
import type { CreateProductPayload } from "../interfaces/create-product-payload.interface"


export const useCreateProduct = () => {

    const router = useRouter();
    const queryClient = useQueryClient();

    const form = reactive<CreateProductPayload>({
        category_id: "",
        description: "",
        image: "",
        name: "",
        price: 0,
        status: false,
        stock: 0
    });


    const { isPending, mutateAsync } = useMutation({
        mutationKey: ["create-product"],
        mutationFn: createProduct,
        onSuccess: (data) => {
            toast.success(`Producto ${ data?.product.name } creado con éxito`)
            queryClient.invalidateQueries({ queryKey: ["products"] })
            router.push({ name: "products" })
        },
        onError: (error: Error) => {
            toast.error(error.message || "Error al crear el producto")
        }
    });

    const onSubmit = async (event: Event) => {

        const formData = new FormData(event.currentTarget as HTMLFormElement);
        const image = formData.get("image") as File;
        const imageUrl = await uploadProductImage(image);

        if( !imageUrl ) {
            toast.error("Error al subir la imagen");
            return;
        }

        form.image = imageUrl;
        await mutateAsync(form);
    }

    return {
        form,
        isPending,
        onSubmit
    }
}
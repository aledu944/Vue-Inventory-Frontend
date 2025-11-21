import { toast } from "vue-sonner";
import { useMutation, useQueryClient } from "@tanstack/vue-query"

import { deactivateProduct } from "../actions/deactivate-product";

export const useDeactivateProduct = (productId: string) => {

    const queryClient = useQueryClient();

    const { isPending, mutateAsync } = useMutation({
        mutationKey: ['deactivate-product', productId],
        mutationFn: deactivateProduct,
        onSuccess: (data) => {
            if(!data){
                toast.error("Failed to deactivate product.");
            }

            toast.success("Producto desactivado con éxito.");
            queryClient.invalidateQueries({ queryKey: ['products'] });
        },
        onError: (error) => {
            toast.error(error);
        }
    })

    const onDeactivate = async () => {
        await mutateAsync(productId);
    }

    return {
        isPending,
        onDeactivate
    }
}
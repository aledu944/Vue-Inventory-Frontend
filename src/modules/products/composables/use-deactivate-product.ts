import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { deactivateProduct } from "../actions/deactivate-product"
import { toast } from "vue-sonner"




export const useDeactivateProduct = (productId: string) => {

    const queryClient = useQueryClient()

    const { isPending, mutateAsync } = useMutation({
        mutationKey: ['deactivate-product'],
        mutationFn: deactivateProduct,
        onSuccess: () => {
            toast.success('Producto desactivado correctamente')
            queryClient.invalidateQueries({ queryKey: ['products'] })
        },
        onError: (error) => {
            toast.error(error)
        }
    })


    const onDeactivate = async () => {
        await mutateAsync(productId)
    }

    return {
        isPending,
        onDeactivate
    }

}
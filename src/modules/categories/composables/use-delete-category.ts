import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { deleteCategory } from "../actions/delete-category"
import { toast } from "vue-sonner";



export const useDeleteCategory = () => {

    const queryClient = useQueryClient();

    const {isPending, mutateAsync } = useMutation({
        mutationFn: deleteCategory,
        onSuccess: (data) => {
            toast.success(data.message, {
                description: 'Categoría eliminada correctamente',
                duration: 4000
            });

            queryClient.invalidateQueries({
                queryKey: ['categories']
            })
        },
        onError: (error) => {
            toast.error( (error as Error).message, {
                description: 'No se pudo eliminar la categoría',
                duration: 4000
            });
        }
    })

    const onDelete = async (id: number) => {
        await mutateAsync(id);
    }

    return {
        isPending,
        onDelete
    }


}
import { useMutation, useQueryClient } from "@tanstack/vue-query"
import { reactive } from "vue"
import { createCategory } from "../actions/create-category"
import { toast } from "vue-sonner"




export const useCreateCategory = () => {

    const query = useQueryClient()

    const form = reactive({
        name: '',
    })

    const { isPending, mutateAsync } = useMutation({
        mutationFn: createCategory,
        onSuccess: (data) => {
            
            toast.success(data.message)

            form.name = '';

            query.invalidateQueries({ queryKey: ['categories'] })

        },
        onError: (error: any) => {
            toast.error(error)
        }
    })


    const onSubmit = async () => {

        if( form.name.trim() === '' ) {
            toast.warning('El nombre es obligatorio')
            return
        }

        await mutateAsync(form.name)
    }

    return {
        form,
        isPending,
        onSubmit
    }

}
import { computed, watch } from "vue";
import { useRoute } from "vue-router";

import { useQuery } from "@tanstack/vue-query"
import { getProducts } from "../actions/get-products"



export const useProducts = () => {

    const router = useRoute();
    const page = computed(() => {
        return parseInt(router.query.page as string) || 1;
    });

    const { data, isPending, error, isError, refetch } = useQuery({
        queryKey: ['products', { page: page.value }],
        queryFn: () => getProducts({ page: page.value, limit: 5 }),
        staleTime: 1000 * 60 * 60 * 24, // 24 hours
    })

    console.log(data.value);

    watch(() => router.query, () => {
        refetch();
    });


    return {
        products: computed(() => data.value?.products || []),
        meta: computed(() => data.value?.meta),
        links: computed(() => data.value?.links),
        isPending,
        isError,
        error,
    }


}
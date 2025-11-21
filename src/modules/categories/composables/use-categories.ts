import { computed, watch } from "vue";
import { useRoute } from "vue-router";

import { useQuery } from "@tanstack/vue-query";
import { getCategories } from "../actions/get-categories";




export const useCategories = (limit: number = 5) => {

    const router = useRoute();
    const page = computed(() => {
        return parseInt(router.query.page as string) || 1;
    });

    const { data, isPending, error, isError, refetch } = useQuery({
        queryKey: ['categories', page.value, limit],
        queryFn: () => getCategories({ page: page.value, limit }),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })


    watch(() => router.query, () => {
        refetch();
    });


    return {
        categories: computed(() => data.value?.categories || [] ),
        meta: computed(() => data.value?.meta ),
        links: computed(() => data.value?.links ),
        isPending,
        isError,
        error,
    }

}
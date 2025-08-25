<script lang="ts" setup>
import { useQuery } from '@tanstack/vue-query'
import { getCategories } from '../actions/get-categories';

const { data, isLoading, error, isError } = useQuery({
    queryKey: ['categories'],
    queryFn: () => getCategories(),
    staleTime: 1000 * 60 * 5, // 5 minutes
})


</script>


<template>
    <div v-if="isLoading">
        <h2>Cargando...</h2>
    </div>


    <div v-else>
        <ul>
            <li v-for="category in data?.categories">
                <h3>{{ category.name }}</h3>
            </li>
        </ul>
    </div>
</template>
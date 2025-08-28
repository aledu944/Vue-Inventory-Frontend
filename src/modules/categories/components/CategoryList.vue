<script lang="ts" setup>
import CategoryCard from './CategoryCard.vue';
import LoaderView from '@/components/LoaderView.vue';
import ErrorMessageView from '@/components/ErrorMessageView.vue';

import { useCategories } from '../composables/use-categories';
import PaginationButtons from '@/components/PaginationButtons.vue';


const { categories, meta, error, isError, isPending } = useCategories();

</script>


<template>
    <LoaderView v-if="isPending" />

    <ErrorMessageView v-else-if="isError" :message="error?.message || 'Error'"/>


    <div v-else>
        <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <li v-for="category in categories">
                <CategoryCard :category="category" />
            </li>
        </ul>
        
        <PaginationButtons :meta="meta!"/>    
    </div>
</template>
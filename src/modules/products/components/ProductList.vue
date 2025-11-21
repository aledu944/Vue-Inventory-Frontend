<script lang="ts" setup>
import LoaderView from '@/components/LoaderView.vue';
import { useProducts } from '../composables/use-products';
import ErrorMessageView from '@/components/ErrorMessageView.vue';
import ProductCard from './ProductCard.vue';
import PaginationButtons from '@/components/PaginationButtons.vue';


const { error, isError, isPending, meta, products } = useProducts();

</script>

<template>
    <LoaderView v-if="isPending" />

    <ErrorMessageView v-else-if="isError" :message="error?.message || 'Error'"/>
    
    <template v-else>
        <ul class="product__list">
            <li v-for="product in products" :key="product.id">
                <ProductCard :product="product"/>
            </li>
        </ul>
        
        <PaginationButtons :meta="meta!"/>
    </template>


</template>
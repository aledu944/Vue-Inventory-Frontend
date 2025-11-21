<script setup lang="ts">
import type { PaginationMeta } from '@/interfaces/pagination-meta.interface';
import { Pagination, PaginationContent, PaginationItem } from './ui/pagination';
import { useRouter } from 'vue-router';

defineProps<{
    meta: PaginationMeta;
}>();


const router = useRouter();

const handleClick = (value: number) => {
    router.push({ 
        query: { 
            page: value 
        } 
    })
}


</script>




<template>
    <Pagination class="mt-4" v-slot="{ page }" :items-per-page="meta?.per_page" :total="meta?.total" :default-page="1">
        <PaginationContent v-slot="{ items }">
            <template v-for="(item, index) in items" :key="index">
                <PaginationItem 
                    v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page"
                    @click="handleClick(item.value)"    
                >
                    {{ item.value }}
                </PaginationItem>
            </template>
        </PaginationContent>
    </Pagination>
</template>
<script setup lang="ts">
import { useCategories } from '../composables/use-categories';
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';


const { categories } = useCategories(100);

</script>






<template>
    <Select>
        <SelectTrigger class="w-full">
            <SelectValue placeholder="Selecciona una categoria"/>
        </SelectTrigger>

        <SelectContent>
            <template v-for="category in categories" :key="category.id">
                <SelectItem :value="category.id">{{ category.name }}</SelectItem>
            </template>
        </SelectContent>

    </Select>
</template>
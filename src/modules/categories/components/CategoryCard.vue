<script lang="ts" setup>
import CardContent from '@/components/ui/card/CardContent.vue';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

import { formatDate } from '@/helpers';
import type { Category } from '../interfaces/category.interface';
import CategoryDropdownActions from './CategoryDropdownActions.vue';


defineProps<{
    category: Category;
}>()

</script>


<template>
    <Card>
        <CardHeader>
            <div class="flex-center justify-between">
                <CardTitle>{{ category.name }}</CardTitle>
                <CategoryDropdownActions :category="category"/>
            </div>
        </CardHeader>

        <CardContent>
            <p>Productos disponibles: 24u. </p>
            <p>F. Registro: {{ formatDate(category.createdAt) }}</p>
        </CardContent>

    </Card>
</template>
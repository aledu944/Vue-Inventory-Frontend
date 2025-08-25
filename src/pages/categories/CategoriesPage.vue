<script setup lang="ts">
import HeaderPage from '@/components/HeaderPage.vue';
import CategoryList from '@/modules/categories/components/CategoryList.vue';

</script>

<template>
    <HeaderPage 
        title="Categorías"
        action-label="Nueva categoría" 
        action-url="/admin/categories/create" 
        description="Aquí puedes administrar las categorías de productos disponibles en el sistema."
        :breadcrumb-items="[
            { title: 'Dashboard', url: '/admin' },
            { title: 'Categorías', url: '/admin/categories' }
        ]" 
    />

    <CategoryList/>
</template>
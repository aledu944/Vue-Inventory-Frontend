<script setup lang="ts">
import HeaderPage from '@/components/HeaderPage.vue';
import CategoryList from '@/modules/categories/components/CategoryList.vue';
import NewCategoryDialog from '@/modules/categories/components/NewCategoryDialog.vue';

</script>

<template>
    <HeaderPage 
        title="Categorías"
        :action-component="NewCategoryDialog"
        description="Aquí puedes administrar las categorías de productos disponibles en el sistema."
        :breadcrumb-items="[
            { title: 'Dashboard', url: '/admin' },
            { title: 'Categorías', url: '/admin/categories' }
        ]" 
    />

    <section class="py-8">
        <div class="container">
            <CategoryList/>
        </div>
    </section>
</template>
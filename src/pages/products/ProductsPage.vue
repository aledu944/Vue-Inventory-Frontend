<script setup lang="ts">
import HeaderPage from '@/components/HeaderPage.vue';
import ProductList from '@/modules/products/components/ProductList.vue';

</script>

<template>
    <HeaderPage 
        title="Productos"
        action-label="+ Nueva producto" 
        action-url="/admin/products/new" 
        description="Aquí puedes administrar los productos disponibles en el sistema."
        :breadcrumb-items="[
            { title: 'Dashboard', url: '/admin' },
            { title: 'Productos', url: '/admin/products' }
        ]" 
    />

    <section class="pt-12">
        <div class="container">
            <ProductList/>
        </div>
    </section>

</template>
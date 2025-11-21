<script setup lang='ts'>
import HeaderPage from '@/components/HeaderPage.vue';
import NewProductForm from '@/modules/products/components/NewProductForm.vue';
</script>

<template>
    <HeaderPage 
        title="Registro de nuevo producto"
        action-label="Volver" 
        action-url="/admin/products" 
        description="Aquí puedes registrar nuevos productos en el sistema."
        :breadcrumb-items="[
            { title: 'Dashboard', url: '/admin' },
            { title: 'Productos', url: '/admin/products' },
            { title: 'Nuevo producto', url: '/admin/products/new' }
        ]" 
    />

    <section class="pt-12">
        <div class="container">
            <NewProductForm/>
        </div>
    </section>
</template>
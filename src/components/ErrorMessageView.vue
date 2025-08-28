<script lang="ts" setup>
    defineProps<{
        message: string
    }>()
</script>


<template>
    <section class="min-h-[70vh] flex-center flex-col">
        <h2 class="text-3xl">Error</h2>
        <p>{{ message }}</p>
    </section>
</template>
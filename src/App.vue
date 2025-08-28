<script setup lang="ts">
import { Toaster } from "vue-sonner";
import 'vue-sonner/style.css'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
</script>

<template>
    <Toaster rich-colors position="top-center" close-button/>
    <router-view/>
    <VueQueryDevtools />
</template>

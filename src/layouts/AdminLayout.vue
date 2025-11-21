<script lang="ts" setup>
import AppSidebar from "@/components/AppSidebar.vue";
import { SidebarProvider } from "@/components/ui/sidebar";


</script>


<template>
    <SidebarProvider>

        <AppSidebar/>
        <main class="w-full pb-8">
            <RouterView/>
        </main>

    </SidebarProvider>
</template>
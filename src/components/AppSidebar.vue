<script setup lang="ts">
import { useRoute } from 'vue-router';
import { sidebarMenuItems } from '@/constants';

import { Package2Icon } from 'lucide-vue-next';
import { Sidebar, SidebarContent, SidebarHeader, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from './ui/sidebar';


const route = useRoute();

</script>




<template>
    <Sidebar>
        <SidebarHeader class="py-8 px-4">
            <div class="flex-center justify-start gap-2">
                <span class="bg-gradient-to-r from-primary to-green-600 p-2 rounded-md inline-flex flex-center">
                    <Package2Icon class="text-white text-base" :size="28"/>
                </span>
                <div>
                    <h1 class="text-xl font-light">Inventory</h1>
                    <p class="text-xs">Management</p>
                </div>
            </div>
        </SidebarHeader>

        <SidebarContent>
            <SidebarGroup>
                
                <SidebarGroupLabel>Menu principal</SidebarGroupLabel>

                <SidebarGroupContent>
                    <SidebarMenu>
                        
                        <SidebarMenuItem v-for="item in sidebarMenuItems" :key="item.url">
                            <SidebarMenuButton :is-active="route.path === item.url" asChild class="sidebar-menu-button">
                                <RouterLink :to="item.url">
                                    <component :is="item.icon"/>
                                    <span>{{ item.title }}</span>
                                </RouterLink>
                            </SidebarMenuButton>
                        </SidebarMenuItem>

                    </SidebarMenu>
                </SidebarGroupContent>

            </SidebarGroup>

        </SidebarContent>

        <!-- SIDEBARFOOTER -->

    </Sidebar>
</template>
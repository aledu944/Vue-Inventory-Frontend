<script setup lang="ts">
import type { Component } from 'vue';

import { Button } from './ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbList } from './ui/breadcrumb';

interface Props {
    title: string;
    description?: string;
    breadcrumbItems: {
        title: string;
        url: string;
    }[]

    actionLabel?: string;
    actionUrl?: string;
    actionComponent?: Component;
}

defineProps<Props>()


</script>



<template>
    <header class="pt-8">
        <div class="container flex justify-between items-center">
            <div>

                <!-- BREADCRUMBS -->
                <Breadcrumb>
                    <BreadcrumbList>
                        <template v-for="item in breadcrumbItems" :key="item.title">
                            <BreadcrumbItem>
                                <BreadcrumbLink as-child>
                                    <RouterLink :to="item.url">
                                        {{ item.title }}
                                    </RouterLink>
                                </BreadcrumbLink>
                            </BreadcrumbItem>

                            <BreadcrumbSeparator v-if="breadcrumbItems.length > 1" />
                        </template>
                    </BreadcrumbList>
                </Breadcrumb>


                <!-- TITLE -->
                <h1>{{ title }}</h1>
                <p class="text-xs text-neutral-400" v-if="description">{{ description }}</p>
            </div>

            <!-- ACTIONS -->
            <RouterLink v-if="actionUrl && actionLabel" :to="actionUrl">
                <Button>
                    {{ actionLabel }}
                </Button>
            </RouterLink>

            <component v-if="actionComponent" :is="actionComponent"/>
        </div>
    </header>
</template>
<script setup lang="ts">
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { EllipsisVertical, Trash } from 'lucide-vue-next';
import { useDeleteCategory } from '../composables/use-delete-category';
import type { Category } from '../interfaces/category.interface';

defineProps<{
    category: Category;
}>()


const { isPending, onDelete } = useDeleteCategory()

</script>




<template>
    <DropdownMenu>
        <DropdownMenuTrigger class="cursor-pointer text-sm">
            <EllipsisVertical/>
        </DropdownMenuTrigger>

        <DropdownMenuContent>
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DropdownMenuSeparator/>

            <DropdownMenuItem :disabled="isPending" @click="() => onDelete(category.id)">
                <span>
                    <Trash/>
                </span>
                Eliminar
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
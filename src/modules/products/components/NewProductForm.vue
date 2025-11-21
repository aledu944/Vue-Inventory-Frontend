<script setup lang='ts'>
import { useCreateProduct } from '../composables/use-create-product';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { FormField, FormItem, FormLabel, FormControl } from '@/components/ui/form';
import { Spinner } from '@/components/ui/spinner';
import CategorySelect from '@/modules/categories/components/CategorySelect.vue';

const { form, onSubmit, isPending } = useCreateProduct();

</script>

<template>

    <form @submit.prevent="onSubmit" class="form">

        <FormField name="status">
            <FormItem class="col-span-2">
                <FormLabel>Estado</FormLabel>
                <FormControl>
                    <Switch v-model="form.status" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="name">
            <FormItem>
                <FormLabel>Nombre</FormLabel>
                <FormControl>
                    <Input v-model="form.name" type="text" placeholder="Nombre del producto" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="description">
            <FormItem>
                <FormLabel>Descripción</FormLabel>
                <FormControl>
                    <Input v-model="form.description" type="text" placeholder="Agrega una descripcion corta" />
                </FormControl>
            </FormItem>
        </FormField>


        <FormField name="price">
            <FormItem>
                <FormLabel>Precio</FormLabel>
                <FormControl>
                    <Input v-model="form.price" type="number" min="0" step="0.1" placeholder="Precio de venta" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="stock">
            <FormItem>
                <FormLabel>Precio</FormLabel>
                <FormControl>
                    <Input v-model="form.stock" type="number" min="0" step="1" placeholder="Stock disponible" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="category_id">
            <FormItem>
                <FormLabel>Categoria</FormLabel>
                <FormControl>
                    <CategorySelect v-model="form.category_id" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="image">
            <FormItem>
                <FormLabel>Imagen</FormLabel>
                <FormControl>
                    <Input name="image" type="file" accept="image/*" />
                </FormControl>
            </FormItem>
        </FormField>

        <Button type="submit" class="col-span-1" :disabled="isPending">
            <Spinner v-if="isPending" />
            Guardar
        </Button>
    </form>
</template>
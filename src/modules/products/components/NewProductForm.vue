<script setup lang="ts">
import { FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import CategorySelect from '@/modules/categories/components/CategorySelect.vue';
import { useCreateProduct } from '../composables/use-create-product';
import { Button } from '@/components/ui/button';


const { form, onSubmit } = useCreateProduct();

</script>




<template>
    <form class="form" @submit.prevent="onSubmit">
        <FormField name="status">
            <FormItem class="col-span-2">
                <FormLabel>Estado</FormLabel>
                <FormControl>
                    <Switch v-model="form.status"/>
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
                <FormLabel>Descripcion</FormLabel>
                <FormControl>
                    <Input v-model="form.description" type="text" placeholder="Agrega una descripcion del producto" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="price">
            <FormItem>
                <FormLabel>Precio</FormLabel>
                <FormControl>
                    <Input v-model="form.price" type="number" step="0.01" placeholder="Precio del producto" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="stock">
            <FormItem>
                <FormLabel>Stock</FormLabel>
                <FormControl>
                    <Input v-model="form.stock" type="number" min="0" placeholder="Cantidad disponible" />
                </FormControl>
            </FormItem>
        </FormField>

        <FormField name="category_id">
            <FormItem>
                <FormLabel>Categoria</FormLabel>
                <FormControl>
                    <CategorySelect v-model="form.category_id"/>
                </FormControl>
            </FormItem>
        </FormField>


        <FormField name="image">
            <FormItem>
                <FormLabel>Imagen</FormLabel>
                    <Input name="image" type="file" placeholder="Imagen del producto" />
                <FormControl>
                </FormControl>
            </FormItem>
        </FormField>

        <Button
            type="submit"
            class="col-span-1"
        >
            Guardar
        </Button>
    </form>
</template>
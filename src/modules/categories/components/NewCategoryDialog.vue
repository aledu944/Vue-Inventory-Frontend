<script setup lang="ts">
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-vue-next';
import { useCreateCategory } from '../composables/use-create-category';


const { form, isPending, onSubmit } = useCreateCategory();



</script>

<template>
    <Dialog>
        <DialogTrigger as-child>
            <Button>
                + Nueva categoría
            </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Regitro de categoria</DialogTitle>
                <DialogDescription>
                    Llena el formulario para registrar una nueva categoría
                </DialogDescription>
            </DialogHeader>

            <form @submit.prevent="onSubmit" class="flex flex-col gap-2">
                <Label>
                    Nombre
                </Label>
                <Input id="name" v-model="form.name" placeholder="Nombre de la categoría" />
                <Button type="submit" class="w-full" :disabled="isPending">
                    <span v-if="isPending" class="flex-center flex gap-2">
                        <Loader2 class="animate-spin" /> Cargando...
                    </span>
                    <span v-else>
                        Guardar
                    </span>
                </Button>
            </form>
        </DialogContent>
    </Dialog>
</template>
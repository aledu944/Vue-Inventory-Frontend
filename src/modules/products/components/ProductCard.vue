<script lang="ts" setup>
import { Badge } from '@/components/ui/badge';
import type { Product } from '../interfaces/product.interface';
import { DollarSign, Edit, Layers, ShoppingCart, Trash } from 'lucide-vue-next';
import { Button } from '@/components/ui/button';
import { useDeactivateProduct } from '../composables/use-deactivate-product';


const { product } = defineProps<{
    product: Product
}>()

const { isPending, onDeactivate } = useDeactivateProduct(product.id)

</script>



<template>

    <div class="product__item">

        <div class="product__item--image">
            <img :src="product.image" :alt="product.name" class="h-18 w-18 rounded-md object-cover" />
        </div>

        <div class="product__item--info">
            <h2 class="text-2xl">{{ product.name }}</h2>

            <div class="flex-center justify-start gap-2 text-sm">
                <Badge :class="product.status ? 'badge-primary' : 'badge-danger'">
                    {{ product.status ? 'Activo' : 'Inactivo' }}
                </Badge>

                <Badge
                    :class="product.stock > 10 ? 'badge-primary' : product.stock > 0 ? 'badge-warning' : 'badge-danger'">
                    <span>{{ product.stock }}u.</span>
                    <span>Disponibles</span>
                </Badge>

                <Badge class="badge">
                    <span>
                        <Layers :size="12" />
                    </span>
                    {{ product.category.name }}
                </Badge>

                <Badge class="badge">
                    <span>
                        <DollarSign :size="12" />
                    </span>
                    {{ product.price }}
                </Badge>
            </div>
        </div>

        <div class="product__item--actions">
            <Button size="icon" variant="outline">
                <ShoppingCart />
            </Button>

            <Button size="icon" variant="outline">
                <Edit />
            </Button>

            <Button :disabled="isPending" size="icon" variant="outline" @click="onDeactivate">
                <Trash />
            </Button>
        </div>
    </div>


</template>
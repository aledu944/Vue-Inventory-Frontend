<script setup lang='ts'>
import type { Product } from '../interfaces/product.interface';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useDeactivateProduct } from '../composables/use-deactivate-product';
import { DollarSign, Edit, Layers, ShoppingCart, Trash } from 'lucide-vue-next';
import { Spinner } from '@/components/ui/spinner';


const props = defineProps<{
    product: Product
}>()


const { isPending, onDeactivate } = useDeactivateProduct(props.product.id);

</script>

<template>
    <div class="product__item">
        <!-- IMAGEN DEL PRODUCTO -->
        <div class="product__item--image">
            <img :src="product.image" :alt="product.name" class="w-10 h-10 rounded-md object-cover" />
        </div>

        <!-- INFORMACION DEL PRODUCTO -->
        <div class="product__item--info">
            <h2>{{ product.name }}</h2>

            <div class="flex-center justify-start gap-2 text-sm">
                <Badge :class="product.status ? 'badge-primary' : 'badge-danger'">
                    {{
                        product.status ? 'Activo' : 'Inactivo'
                    }}
                </Badge>

                <Badge
                    :class="product.stock > 10 ? 'badge-primary' : product.stock > 0 ? 'badge-warning' : 'badge-danger'">
                    <span>{{ product.stock }}u. </span>
                    <span>Disponible</span>
                </Badge>

                <Badge class="badge">
                    <Layers class="size-5" />
                    <span>{{ product.category.name }}</span>
                </Badge>

                <Badge class="badge">
                    <DollarSign class="size-5" />
                    <span>{{ product.price }}</span>
                </Badge>
            </div>
        </div>

        <!-- PRODUCT ACTIONS -->
        <div class="product__item--actions">
            <Button size="icon" variant="outline">
                <ShoppingCart />
            </Button>

            <Button size="icon" variant="outline">
                <Edit />
            </Button>

            <Button size="icon" variant="outline" @click="onDeactivate" :disabled="isPending">
                <Spinner v-if="isPending" />
                <Trash v-else />
            </Button>
        </div>
    </div>
</template>
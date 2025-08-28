<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next';

</script>



<template>
    <section class="min-h-[50vh] flex-center">
        <div class="loader text-white">
            <Loader2 class="animate-spin" /> <span>Cargando recursos...</span>
        </div>
    </section>
</template>
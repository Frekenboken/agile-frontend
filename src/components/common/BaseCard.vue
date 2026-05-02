<template>
    <div :class="['card bg-base-100 shadow-xl', { 'cursor-pointer hover:shadow-2xl transition-shadow': clickable }]">
        <figure v-if="$slots.image" class="px-6 pt-6">
            <slot name="image" />
        </figure>

        <div class="card-body">
            <h2 v-if="title" class="card-title">
                <slot name="title">{{ title }}</slot>
            </h2>

            <slot />

            <div v-if="$slots.actions" class="card-actions justify-end mt-4">
                <slot name="actions" />
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    title: String,
    clickable: Boolean
})
</script>
<template>
    <button :class="[
        'btn',
        variantClass,
        sizeClass,
        { 'loading': loading, 'btn-block': block, 'btn-disabled': disabled }
    ]" :disabled="loading || disabled" :type="type" @click="$emit('click', $event)">
        <span v-if="loading" class="loading loading-spinner loading-xs"></span>
        <slot v-else />
    </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: {
        type: String,
        default: 'primary',
        validator: (v) => ['primary', 'secondary', 'accent', 'ghost', 'error'].includes(v)
    },
    size: {
        type: String,
        default: 'md',
        validator: (v) => ['xs', 'sm', 'md', 'lg'].includes(v)
    },
    type: {
        type: String,
        default: 'button'
    },
    loading: Boolean,
    disabled: Boolean,
    block: Boolean
})

defineEmits(['click'])

const variantClass = computed(() => `btn-${props.variant}`)
const sizeClass = computed(() => `btn-${props.size}`)
</script>
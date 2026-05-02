<template>
    <div v-if="show" :class="[`alert alert-${type}`, { 'alert-dismissible': dismissible }]">
        <component :is="iconComponent" class="w-5 h-5" />
        <span>{{ message }}</span>
        <button v-if="dismissible" @click="$emit('close')" class="btn btn-ghost btn-xs">
            <X class="w-4 h-4" />
        </button>
    </div>
</template>

<script setup>
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-vue-next'

const props = defineProps({
    show: {
        type: Boolean,
        default: true
    },
    type: {
        type: String,
        default: 'info',
        validator: (v) => ['info', 'success', 'warning', 'error'].includes(v)
    },
    message: String,
    dismissible: Boolean
})

defineEmits(['close'])

const iconMap = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info
}

const iconComponent = computed(() => iconMap[props.type])
</script>
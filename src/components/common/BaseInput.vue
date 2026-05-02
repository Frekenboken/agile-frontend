<template>
    <div class="form-control w-full">
        <label v-if="label" class="label">
            <span class="label-text">{{ label }}</span>
            <span v-if="required" class="label-text-alt text-error">*</span>
        </label>

        <input :type="type" :value="modelValue" :placeholder="placeholder" :class="[
            'input input-bordered w-full',
            { 'input-error': error }
        ]" @input="$emit('update:modelValue', $event.target.value)" @blur="$emit('blur')" />

        <label v-if="error" class="label">
            <span class="label-text-alt text-error">{{ error }}</span>
        </label>
    </div>
</template>

<script setup>
defineProps({
    modelValue: [String, Number],
    label: String,
    type: {
        type: String,
        default: 'text'
    },
    placeholder: String,
    error: String,
    required: Boolean
})

defineEmits(['update:modelValue', 'blur'])
</script>
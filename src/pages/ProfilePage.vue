<template>
    <div class="max-w-2xl mx-auto space-y-6">
        <h1 class="text-3xl font-bold">Профиль</h1>

        <!-- User Info Card -->
        <BaseCard>
            <div class="flex items-center gap-6">
                <div v-if="authStore.user?.avatar" class="avatar">
                    <div class="w-24 rounded-full">
                        <img :src="authStore.user.avatar" :alt="authStore.user?.name || 'User'" />
                    </div>
                </div>
                <div v-else class="avatar avatar-placeholder">
                    <div class="bg-primary text-primary-content w-24 rounded-full">
                        <span class="text-5xl">{{ authStore.user?.name?.charAt(0)?.toUpperCase() || 'U' }}</span>
                    </div>
                </div>

                <div class="flex-1">
                    <h2 class="text-2xl font-bold">{{ authStore.user?.name || 'Пользователь' }}</h2>
                    <p class="text-base-content/60 flex items-center gap-2 mt-1">
                        <Mail class="w-4 h-4" />
                        {{ authStore.user?.email || 'email@example.com' }}
                    </p>
                    <div class="badge badge-primary mt-2">Активный</div>
                </div>
            </div>
        </BaseCard>

        <!-- Edit Form -->
        <BaseCard title="Редактировать профиль">
            <form @submit.prevent="handleSave" class="space-y-4">
                <BaseInput v-model="form.name" label="Имя" placeholder="Ваше имя" :error="errors.name" />

                <BaseInput v-model="form.email" label="Email" type="email" placeholder="your@email.com"
                    :error="errors.email" />

                <BaseInput v-model="form.phone" label="Телефон" type="tel" placeholder="+7 (999) 123-45-67" />

                <div class="form-control w-full">
                    <label class="label">
                        <span class="label-text">О себе</span>
                    </label>
                    <textarea v-model="form.bio" class="textarea textarea-bordered h-24"
                        placeholder="Расскажите о себе..." />
                </div>

                <div v-if="successMessage" class="alert alert-success">
                    <CheckCircle class="w-5 h-5" />
                    <span>{{ successMessage }}</span>
                </div>

                <div class="flex gap-2 justify-end">
                    <BaseButton variant="ghost" @click="resetForm">
                        Отмена
                    </BaseButton>
                    <BaseButton type="submit" variant="primary" :loading="loading">
                        <Save class="w-4 h-4" />
                        Сохранить
                    </BaseButton>
                </div>
            </form>
        </BaseCard>

        <!-- Danger Zone -->
        <BaseCard>
            <p class="text-sm text-base-content/60 mb-4">
                После удаления аккаунта восстановить его будет невозможно
            </p>
            <BaseButton variant="error" size="sm" @click="showDeleteConfirm = true">
                <Trash2 class="w-4 h-4" />
                Удалить аккаунт
            </BaseButton>
        </BaseCard>
    </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth.store'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { Mail, Save, Trash2, AlertTriangle, CheckCircle } from 'lucide-vue-next'

const authStore = useAuthStore()

const form = ref({
    name: authStore.user?.name || '',
    email: authStore.user?.email || '',
    phone: '',
    bio: ''
})

const loading = ref(false)
const successMessage = ref('')
const errors = ref({})
const showDeleteConfirm = ref(false)
const deleteConfirmation = ref('')

const validateForm = () => {
    errors.value = {}

    if (!form.value.name?.trim()) {
        errors.value.name = 'Имя обязательно'
    }

    if (!form.value.email?.trim()) {
        errors.value.email = 'Email обязателен'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
        errors.value.email = 'Неверный формат email'
    }

    return Object.keys(errors.value).length === 0
}

const handleSave = async () => {
    if (!validateForm()) return

    loading.value = true
    successMessage.value = ''

    try {
        // Имитация API запроса
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Обновляем данные пользователя в сторе
        authStore.user = {
            ...authStore.user,
            name: form.value.name,
            email: form.value.email
        }

        successMessage.value = 'Профиль успешно обновлен'

        setTimeout(() => {
            successMessage.value = ''
        }, 3000)
    } catch (error) {
        console.error('Ошибка сохранения:', error)
    } finally {
        loading.value = false
    }
}

const resetForm = () => {
    form.value = {
        name: authStore.user?.name || '',
        email: authStore.user?.email || '',
        phone: '',
        bio: ''
    }
    errors.value = {}
}

const handleDelete = async () => {
    try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        await authStore.logout()
    } catch (error) {
        console.error('Ошибка удаления:', error)
    }
}
</script>
<template>
  <BaseCard>
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold">Создание аккаунта</h2>
      <p class="text-base-content/60 mt-2">Зарегистрируйтесь, чтобы начать</p>
    </div>

    <BaseAlert v-if="authStore.error" type="error" :message="authStore.error" dismissible
      @close="authStore.clearError()" class="mb-4" />

    <form @submit.prevent="handleRegister" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <BaseInput v-model="form.firstName" label="Имя" placeholder="Иван" :error="errors.firstName" required />

        <BaseInput v-model="form.lastName" label="Фамилия" placeholder="Иванов" :error="errors.lastName" required />
      </div>

      <BaseInput v-model="form.email" label="Email" type="email" placeholder="your@email.com" :error="errors.email"
        required />

      <BaseInput v-model="form.password" label="Пароль" type="password" placeholder="Минимум 8 символов"
        :error="errors.password" required />

      <BaseInput v-model="form.confirmPassword" label="Подтверждение пароля" type="password"
        placeholder="Повторите пароль" :error="errors.confirmPassword" required />

      <!-- Password strength indicator -->
      <div v-if="form.password" class="space-y-2">
        <div class="flex gap-1">
          <div v-for="i in 4" :key="i" class="h-1 flex-1 rounded-full transition-colors"
            :class="i <= passwordStrength ? `bg-${strengthColor}` : 'bg-base-300'" />
        </div>
        <p class="text-xs" :class="`text-${strengthColor}`">
          {{ strengthText }}
        </p>
      </div>

      <div class="flex items-start gap-2 mt-4">
        <input type="checkbox" v-model="agreedToTerms" class="checkbox checkbox-primary checkbox-sm mt-1" />
        <span class="text-sm">
          Я принимаю
          <a href="#" class="link link-primary">условия использования</a> и
          <a href="#" class="link link-primary">политику конфиденциальности</a>
        </span>
      </div>

      <BaseButton type="submit" variant="primary" block :loading="authStore.loading" :disabled="!agreedToTerms">
        <UserPlus class="w-4 h-4" />
        Зарегистрироваться
      </BaseButton>
    </form>

    <p class="text-center mt-6 text-sm">
      Уже есть аккаунт?
      <router-link to="/auth/login" class="link link-primary font-medium">
        Войти
      </router-link>
    </p>
  </BaseCard>
</template>

<script setup>
import { UserPlus } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth.store'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseAlert from '@/components/common/BaseAlert.vue'

const authStore = useAuthStore()

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const agreedToTerms = ref(false)
const errors = ref({})

// Password strength logic
const passwordStrength = computed(() => {
  let score = 0
  if (form.value.password.length >= 8) score++
  if (/[A-Z]/.test(form.value.password)) score++
  if (/[0-9]/.test(form.value.password)) score++
  if (/[^A-Za-z0-9]/.test(form.value.password)) score++
  return score
})

const strengthColor = computed(() => {
  const colors = ['error', 'warning', 'info', 'success']
  return colors[passwordStrength.value - 1] || 'error'
})

const strengthText = computed(() => {
  const texts = ['Очень слабый', 'Слабый', 'Средний', 'Хороший', 'Отличный']
  return texts[passwordStrength.value]
})

const validateForm = () => {
  errors.value = {}

  if (!form.value.firstName) {
    errors.value.firstName = 'Имя обязательно'
  }

  if (!form.value.lastName) {
    errors.value.lastName = 'Фамилия обязательна'
  }

  if (!form.value.email) {
    errors.value.email = 'Email обязателен'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Неверный формат email'
  }

  if (!form.value.password) {
    errors.value.password = 'Пароль обязателен'
  } else if (form.value.password.length < 8) {
    errors.value.password = 'Минимум 8 символов'
  }

  if (form.value.password !== form.value.confirmPassword) {
    errors.value.confirmPassword = 'Пароли не совпадают'
  }

  return Object.keys(errors.value).length === 0
}

const handleRegister = async () => {
  if (!validateForm()) return

  try {
    await authStore.register({
      firstName: form.value.firstName,
      lastName: form.value.lastName,
      email: form.value.email,
      password: form.value.password
    })
  } catch (error) {
    console.error('Registration failed:', error)
  }
}
</script>
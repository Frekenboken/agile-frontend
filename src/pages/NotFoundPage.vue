<template>
    <div class="h-screen flex items-center justify-center px-4">
        <div class="text-center">
            <!-- 404 с эффектом -->
            <div class="relative inline-block mb-6">
                <div class="text-[150px] md:text-[200px] font-black leading-none tracking-tighter">
                    <span class="text-primary">4</span>
                    <span class="text-base-content/20">0</span>
                    <span class="text-secondary">4</span>
                </div>
            </div>

            <!-- Сообщение -->
            <div class="space-y-4 mb-8">
                <h2 class="text-2xl md:text-3xl font-bold">
                    Страница не найдена
                </h2>
                <p class="text-base-content/60 max-w-md mx-auto">
                    Извините, мы не можем найти страницу, которую вы ищете.
                    Возможно, она была перемещена или вы ввели неверный адрес.
                </p>
            </div>

            <!-- Кнопки -->
            <div class="flex flex-col sm:flex-row gap-3 justify-center">
                <BaseButton variant="primary" @click="$router.push('/')">
                    <Home class="w-4 h-4" />
                    На главную
                </BaseButton>

                <BaseButton variant="outline" @click="goBack">
                    <ArrowLeft class="w-4 h-4" />
                    Назад
                </BaseButton>
            </div>

            <!-- Статус код с юмором -->
            <p class="text-xs text-base-content/40 mt-8">
                Error 404 | The page you're looking for seems to have vanished into thin air
            </p>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Home, ArrowLeft, AlertCircle } from 'lucide-vue-next'
import BaseButton from '@/components/common/BaseButton.vue'

const router = useRouter()

const goBack = () => {
    router.back()
}
</script>
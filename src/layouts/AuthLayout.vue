<template>
    <div class="min-h-screen bg-base-200 flex items-center justify-center p-4">
        <div class="w-full max-w-md">
            <!-- Logo/Brand -->
            <div class="text-center mb-8">
                <div class="flex justify-center mb-4">
                    <div class="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                        <Shield class="w-8 h-8 text-primary-content" />
                    </div>
                </div>
                <h1 class="text-3xl font-bold">MyApp</h1>
                <p class="text-base-content/60 mt-2">Добро пожаловать</p>
            </div>

            <router-view v-slot="{ Component }">
                <transition name="slide-up" mode="out-in">
                    <component :is="Component" />
                </transition>
            </router-view>
        </div>
    </div>
</template>

<script setup>
import { Shield } from 'lucide-vue-next'
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
    transition: all 0.3s ease;
}

.slide-up-enter-from {
    opacity: 0;
    transform: translateY(20px);
}

.slide-up-leave-to {
    opacity: 0;
    transform: translateY(-20px);
}
</style>
<template>
    <div class="min-h-screen bg-base-200">
        <AppNavbar />

        <div class="flex">
            <AppSidebar />

            <main class="flex-1 p-6 ml-64 mt-16">
                <router-view v-slot="{ Component }" class="">
                    <transition name="fade" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </main>
        </div>


    </div>
    <AppFooter />
</template>

<script setup>
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
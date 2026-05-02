<template>
    <nav class="navbar bg-base-100 shadow-lg fixed top-0 z-50 h-16">
        <div class="flex-1">
            <button class="btn btn-ghost text-xl gap-2" @click="router.push('/')">
                <Shield class="w-6 h-6" />
                <span class="hidden sm:inline">MyApp</span>
            </button>
        </div>

        <div class="flex gap-4">
            <!-- Notifications -->
            <button class="btn btn-ghost btn-circle">
                <div class="indicator">
                    <Bell class="w-5 h-5" />
                    <span class="badge badge-sm badge-primary indicator-item p-0.5">99+</span>
                </div>
            </button>

            <!-- Theme Switcher -->
            <div class="dropdown dropdown-end">
                <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
                    <Palette class="w-5 h-5" />
                </div>
                <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52 mt-4">
                    <li v-for="theme in themes" :key="theme.value">
                        <button @click="setTheme(theme.value)" :class="{ 'active': currentTheme === theme.value }">
                            <component :is="theme.icon" class="w-4 h-4" />
                            {{ theme.label }}
                        </button>
                    </li>
                </ul>
            </div>

            <!-- User Menu -->
            <div class="dropdown dropdown-end">
                <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
                    <div v-if="authStore.user?.avatar" class="avatar">
                        <div class="w-10 rounded-full">
                            <img :src="authStore.user.avatar" :alt="authStore.user?.name || 'User'" />
                        </div>
                    </div>
                    <div v-else class="avatar avatar-placeholder">
                        <div class="bg-primary text-primary-content w-10 rounded-full">
                            <span class="text-sm">{{ authStore.user?.name?.charAt(0)?.toUpperCase() || 'U' }}</span>
                        </div>
                    </div>
                </div>

                <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52 mt-4">
                    <li class="menu-title px-4 py-2">
                        <span class="text-sm font-medium">{{ authStore.user?.name || 'Пользователь' }}</span>
                        <span class="text-xs text-base-content/60">{{ authStore.user?.email || 'email@example.com'
                        }}</span>
                    </li>
                    <div class="divider my-0"></div>
                    <li>
                        <router-link to="/profile" class="justify-between">
                            Профиль
                            <User class="w-4 h-4" />
                        </router-link>
                    </li>
                    <li>
                        <router-link to="/settings" class="justify-between">
                            Настройки
                            <Settings class="w-4 h-4" />
                        </router-link>
                    </li>
                    <li>
                        <button @click="handleLogout" class="text-error justify-between">
                            Выйти
                            <LogOut class="w-4 h-4" />
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth.store'
import { useThemeStore } from '@/stores/theme.store'
import {
    Shield, Bell, User, Settings, LogOut,
    Palette, Sun, Moon, Sparkles
} from 'lucide-vue-next'

const authStore = useAuthStore()
const themeStore = useThemeStore()
const router = useRouter()

const themes = [
    { value: 'light', label: 'Светлая', icon: Sun },
    { value: 'dark', label: 'Тёмная', icon: Moon },
    { value: 'cupcake', label: 'Капкейк', icon: Sparkles },
    { value: 'dracula', label: 'Дракула', icon: Sparkles },
    { value: 'sunset', label: 'Закат', icon: Sparkles },
    { value: 'forest', label: 'Лес', icon: Sparkles },
]

const currentTheme = computed(() => themeStore.currentTheme)

const setTheme = (theme) => {
    themeStore.setTheme(theme)
    document.querySelector('.dropdown-open')?.blur()
}

const handleLogout = async () => {
    await authStore.logout()
}
</script>
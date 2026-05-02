<template>
    <aside class="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-base-100 shadow-xl overflow-y-auto">
        <ul class="menu p-4 w-full">
            <!-- Main Navigation -->
            <li class="menu-title">
                <span>Главное меню</span>
            </li>

            <li v-for="item in mainMenuItems" :key="item.path">
                <router-link :to="item.path" class="flex items-center gap-3" :class="{ 'active': isActive(item.path) }">
                    <component :is="item.icon" class="w-5 h-5" />
                    {{ item.label }}
                    <span v-if="item.badge" class="badge badge-sm ml-auto">{{ item.badge }}</span>
                </router-link>
            </li>

            <div class="divider"></div>

            <!-- Secondary Navigation -->
            <li class="menu-title">
                <span>Дополнительно</span>
            </li>

            <li v-for="item in secondaryMenuItems" :key="item.path">
                <router-link :to="item.path" class="flex items-center gap-3" :class="{ 'active': isActive(item.path) }">
                    <component :is="item.icon" class="w-5 h-5" />
                    {{ item.label }}
                </router-link>
            </li>

            <div class="divider"></div>

            <!-- User Info -->
            <li class="menu-title">
                <span>Пользователи</span>
            </li>

            <div class="avatar-group -space-x-6">
                <div v-for="n in 6" class="avatar">
                    <div class="w-10">
                        <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" />
                    </div>
                </div>
                <div class="avatar avatar-placeholder">
                    <div class="bg-neutral text-neutral-content w-10">
                        <span>99+</span>
                    </div>
                </div>

            </div>
        </ul>
    </aside>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth.store'
import {
    LayoutDashboard, Users, FolderKanban, MessageSquare,
    Calendar, Settings, HelpCircle, FileText
} from 'lucide-vue-next'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const mainMenuItems = [
    { path: '/', label: 'Дашборд', icon: LayoutDashboard },
    { path: '/users', label: 'Пользователи', icon: Users, badge: '12' },
    { path: '/projects', label: 'Проекты', icon: FolderKanban },
    { path: '/messages', label: 'Сообщения', icon: MessageSquare, badge: '5' },
    { path: '/calendar', label: 'Календарь', icon: Calendar }
]

const secondaryMenuItems = [
    { path: '/settings', label: 'Настройки', icon: Settings },
    { path: '/help', label: 'Помощь', icon: HelpCircle },
    { path: '/docs', label: 'Документация', icon: FileText }
]

const isActive = (path) => {
    if (path === '/') return route.path === '/'
    return route.path.startsWith(path)
}
</script>
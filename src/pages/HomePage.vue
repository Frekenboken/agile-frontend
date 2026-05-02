<template>
  <div class="space-y-6">
    <!-- Welcome Section -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold">
          Добро пожаловать, {{ authStore.user?.firstName || 'Гость' }}!
        </h1>
        <p class="text-base-content/60 mt-1">Вот что происходит с вашими проектами сегодня.</p>
      </div>
      <BaseButton variant="primary" @click="createNewProject">
        <Plus class="w-4 h-4" />
        Новый проект
      </BaseButton>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <BaseCard v-for="stat in stats" :key="stat.label">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-base-content/60">{{ stat.label }}</p>
            <p class="text-2xl font-bold mt-1">{{ stat.value }}</p>
            <div class="flex items-center gap-1 mt-2">
              <component :is="stat.trend > 0 ? TrendingUp : TrendingDown" class="w-4 h-4"
                :class="stat.trend > 0 ? 'text-success' : 'text-error'" />
              <span class="text-sm" :class="stat.trend > 0 ? 'text-success' : 'text-error'">
                {{ Math.abs(stat.trend) }}%
              </span>
              <span class="text-sm text-base-content/60">vs прошлый месяц</span>
            </div>
          </div>
          <div class="p-3 rounded-lg" :class="stat.bgClass">
            <component :is="stat.icon" class="w-6 h-6" :class="stat.iconClass" />
          </div>
        </div>
      </BaseCard>
    </div>

    <!-- Charts & Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Chart -->
      <BaseCard class="lg:col-span-2">
        <h3 class="card-title">Активность</h3>
        <div class="h-64 bg-base-200 rounded-lg mt-4 flex items-center justify-center">
          <BarChart3 class="w-12 h-12 text-base-content/30" />
          <span class="ml-2 text-base-content/30">Chart placeholder</span>
        </div>
      </BaseCard>

      <!-- Recent Activity -->
      <BaseCard>
        <h3 class="card-title">Последние действия</h3>
        <div class="space-y-4 mt-4">
          <div v-for="activity in recentActivities" :key="activity.id" class="flex items-start gap-3">
            <div class="avatar avatar-placeholder">
              <div class="bg-primary text-primary-content w-10 rounded-full">
                <span class="text-sm">{{ activity.user?.charAt(0)?.toUpperCase() || 'U' }}</span>
              </div>
            </div>
            <div class="flex-1">
              <p class="text-sm">
                <span class="font-medium">{{ activity.user }}</span>
                {{ activity.action }}
              </p>
              <p class="text-xs text-base-content/60">{{ activity.time }}</p>
            </div>
          </div>
        </div>
      </BaseCard>
    </div>

    <!-- Projects Table -->
    <BaseCard>
      <div class="flex justify-between items-center">
        <h3 class="card-title">Ваши проекты</h3>
        <div class="join">
          <input class="input input-bordered input-sm join-item" placeholder="Поиск проектов..." />
          <button class="btn btn-sm join-item">
            <Search class="w-4 h-4" />
          </button>
        </div>
      </div>

      <div class="overflow-x-auto mt-4">
        <table class="table">
          <thead>
            <tr>
              <th>Проект</th>
              <th>Статус</th>
              <th>Прогресс</th>
              <th>Дедлайн</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="project in projects" :key="project.id">
              <td>
                <div class="flex items-center gap-3">
                  <div class="avatar avatar-placeholder">
                    <div class="text-white font-bold w-8 rounded-lg" :class="project.color">
                      <span class="text-sm">{{ project.name[0] }}</span>
                    </div>
                  </div>
                  <div>
                    <div class="font-bold">{{ project.name }}</div>
                    <div class="text-sm opacity-50">{{ project.team }}</div>
                  </div>
                </div>
              </td>
              <td>
                <div :class="`badge badge-${project.statusColor} gap-2`">
                  {{ project.status }}
                </div>
              </td>
              <td>
                <div class="flex items-center gap-2">
                  <progress class="progress progress-primary w-24" :value="project.progress" max="100" />
                  <span class="text-sm">{{ project.progress }}%</span>
                </div>
              </td>
              <td class="text-sm">{{ project.deadline }}</td>
              <td>
                <div class="flex gap-2">
                  <button class="btn btn-ghost btn-xs">
                    <Eye class="w-4 h-4" />
                  </button>
                  <button class="btn btn-ghost btn-xs">
                    <Edit class="w-4 h-4" />
                  </button>
                  <button class="btn btn-ghost btn-xs text-error">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth.store'
import {
  Plus, TrendingUp, TrendingDown, BarChart3, Search,
  Users, FolderKanban, CheckCircle, Clock,
  Eye, Edit, Trash2
} from 'lucide-vue-next'

const authStore = useAuthStore()

const stats = [
  {
    label: 'Всего проектов',
    value: '24',
    trend: 12,
    icon: FolderKanban,
    bgClass: 'bg-primary/10',
    iconClass: 'text-primary'
  },
  {
    label: 'Активных задач',
    value: '145',
    trend: 8,
    icon: CheckCircle,
    bgClass: 'bg-success/10',
    iconClass: 'text-success'
  },
  {
    label: 'Пользователей',
    value: '1,234',
    trend: -3,
    icon: Users,
    bgClass: 'bg-info/10',
    iconClass: 'text-info'
  },
  {
    label: 'В ожидании',
    value: '18',
    trend: 5,
    icon: Clock,
    bgClass: 'bg-warning/10',
    iconClass: 'text-warning'
  }
]

const recentActivities = [
  {
    id: 1,
    user: 'Анна К.',
    action: 'завершила задачу "Настройка CI/CD"',
    time: '5 минут назад',
    avatar: '/api/placeholder/32/32'
  },
  {
    id: 2,
    user: 'Дмитрий С.',
    action: 'создал новый проект',
    time: '1 час назад',
    avatar: '/api/placeholder/32/32'
  },
  {
    id: 3,
    user: 'Елена М.',
    action: 'обновила статус бага #123',
    time: '3 часа назад',
    avatar: '/api/placeholder/32/32'
  }
]

const projects = [
  {
    id: 1,
    name: 'Web App',
    team: 'Frontend Team',
    color: 'bg-primary',
    status: 'В процессе',
    statusColor: 'info',
    progress: 75,
    deadline: '2024-02-15'
  },
  {
    id: 2,
    name: 'Mobile App',
    team: 'Mobile Team',
    color: 'bg-success',
    status: 'Завершен',
    statusColor: 'success',
    progress: 100,
    deadline: '2024-01-30'
  },
  {
    id: 3,
    name: 'API Gateway',
    team: 'Backend Team',
    color: 'bg-warning',
    status: 'На паузе',
    statusColor: 'warning',
    progress: 45,
    deadline: '2024-03-01'
  }
]

const createNewProject = () => {
  // Logic for creating new project
}
</script>
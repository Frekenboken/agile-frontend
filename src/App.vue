<template>
  <router-view />
</template>

<script setup>
import { useThemeStore } from '@/stores/theme.store'

const themeStore = useThemeStore()

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'light'
  document.documentElement.setAttribute('data-theme', savedTheme)
})
</script>
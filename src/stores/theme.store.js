import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref(localStorage.getItem('theme') || 'light')

  const setTheme = (theme) => {
    currentTheme.value = theme
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }

  // Initialize theme on store creation
  document.documentElement.setAttribute('data-theme', currentTheme.value)

  return {
    currentTheme,
    setTheme
  }
})
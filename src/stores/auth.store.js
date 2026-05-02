import { defineStore } from 'pinia'
import { authApi } from '@/api/endpoints/auth'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  async function login(credentials) {
    try {
      loading.value = true
      error.value = null
      
      const response = await authApi.login(credentials)
      token.value = response.token
      user.value = response.user
      localStorage.setItem('token', response.token)
      
      const redirect = router.currentRoute.value.query.redirect || '/'
      router.push(redirect)
    } catch (err) {
      error.value = err.response?.data?.message || 'Ошибка входа'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(userData) {
    try {
      loading.value = true
      error.value = null
      
      const response = await authApi.register(userData)
      token.value = response.token
      user.value = response.user
      localStorage.setItem('token', response.token)
      
      router.push('/')
    } catch (err) {
      error.value = err.response?.data?.message || 'Ошибка регистрации'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchUser() {
    try {
      loading.value = true
      const response = await authApi.getProfile()
      user.value = response
    } catch (err) {
      error.value = err.response?.data?.message || 'Ошибка получения данных пользователя'
      if (err.response?.status === 401) {
        logout()
      }
    } finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    router.push('/auth/login')
  }

  function clearError() {
    error.value = null
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    fetchUser,
    logout,
    clearError
  }
})
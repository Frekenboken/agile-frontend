import apiClient from '../client'

export const authApi = {
  login(credentials) {
    return apiClient.post('/auth/login', credentials)
  },
  
  register(userData) {
    return apiClient.post('/auth/register', userData)
  },
  
  logout() {
    return apiClient.post('/auth/logout')
  },
  
  getProfile() {
    return apiClient.post('/auth/profile')
  },

  // Рефреш токен нужно добавить в API
  // refreshToken() {
  //   return apiClient.post('/auth/refresh')
  // }
}

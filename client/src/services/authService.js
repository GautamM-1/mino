import { apiClient } from './apiClient'

export const authService = {
  async getCurrentUser() {
    const { data } = await apiClient.get('/users/current-user')
    return data?.data || null
  },

  async login({ email, username, password }) {
    const body = { password }
    if (email) body.email = email.trim()
    if (username) body.username = username.trim()

    const { data } = await apiClient.post('/users/login', body)
    return data?.data?.user || null
  },

  async register({ username, fullName, email, password }) {
    await apiClient.post('/users/register', {
      username: username.trim(),
      fullName: fullName.trim(),
      email: email.trim(),
      password,
    })

    return authService.login({ email, password })
  },

  async logout() {
    await apiClient.post('/users/logout')
  },

  async updateProfile({ fullName, email }) {
    const { data } = await apiClient.patch('/users/update-profile', {
      fullName: fullName.trim(),
      email: email.trim(),
    })
    return data?.data
  },

  async changePassword({ oldPassword, newPassword }) {
    await apiClient.patch('/users/change-password', { oldPassword, newPassword })
    return true
  },
}

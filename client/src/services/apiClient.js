import axios from 'axios'
import { APP_CONFIG } from '@/constants/config'

export class ApiClientError extends Error {
  constructor(message, status = 500, errors = []) {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.errors = Array.isArray(errors) ? errors : []
  }
}

export const apiClient = axios.create({
  baseURL: APP_CONFIG.API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

let refreshPromise = null

const SKIP_REFRESH_PATHS = [
  '/users/login',
  '/users/register',
  '/users/refresh-token',
]

function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(
        `${APP_CONFIG.API_BASE_URL}/users/refresh-token`,
        {},
        { withCredentials: true }
      )
      .then(() => true)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error.response?.status
    const url = originalRequest?.url || ''

    const shouldRefresh =
      status === 401 &&
      originalRequest &&
      !originalRequest._retried &&
      !SKIP_REFRESH_PATHS.some((path) => url.includes(path))

    if (shouldRefresh) {
      originalRequest._retried = true
      const refreshed = await refreshAccessToken()
      if (refreshed) {
        return apiClient(originalRequest)
      }
    }

    const payload = error.response?.data
    return Promise.reject(
      new ApiClientError(
        payload?.message || error.message || 'Request failed',
        status || 500,
        payload?.errors || []
      )
    )
  }
)

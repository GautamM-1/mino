export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  ANALYTICS: '/analytics/:id',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
  SHORT_REDIRECT: '/:shortCode',
}

export const buildAnalyticsRoute = (id) => `/analytics/${id}`

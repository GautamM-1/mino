import { createBrowserRouter } from 'react-router-dom'
import { PageLoader } from '@/components/common/PageLoader'
import { MainLayout } from '@/components/layout/MainLayout'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { ROUTES } from '@/constants/routes'
import {
  AnalyticsPage,
  DashboardPage,
  HomePage,
  LoginPage,
  NotFoundPage,
  ProfilePage,
  RedirectPage,
  RegisterPage,
} from './lazyPages'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: (
          <PageLoader>
            <HomePage />
          </PageLoader>
        ),
      },
      {
        path: ROUTES.LOGIN,
        element: (
          <PageLoader>
            <LoginPage />
          </PageLoader>
        ),
      },
      {
        path: ROUTES.REGISTER,
        element: (
          <PageLoader>
            <RegisterPage />
          </PageLoader>
        ),
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: ROUTES.DASHBOARD,
            element: (
              <PageLoader>
                <DashboardPage />
              </PageLoader>
            ),
          },
          {
            path: ROUTES.ANALYTICS,
            element: (
              <PageLoader>
                <AnalyticsPage />
              </PageLoader>
            ),
          },
          {
            path: ROUTES.PROFILE,
            element: (
              <PageLoader>
                <ProfilePage />
              </PageLoader>
            ),
          },
        ],
      },
      {
        path: ROUTES.SHORT_REDIRECT,
        element: (
          <PageLoader>
            <RedirectPage />
          </PageLoader>
        ),
      },
      {
        path: '*',
        element: (
          <PageLoader>
            <NotFoundPage />
          </PageLoader>
        ),
      },
    ],
  },
])

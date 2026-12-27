import { MotionConfig } from 'motion/react'
import { RouterProvider } from 'react-router-dom'
import { IntroSplash } from '@/components/common/IntroSplash'
import { ToastContainer } from '@/components/ui'
import { AuthProvider } from '@/context/AuthContext'
import { ThemeProvider } from '@/context/ThemeContext'
import { ToastProvider } from '@/context/ToastContext'
import { router } from './router'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <IntroSplash />
            <RouterProvider router={router} />
            <ToastContainer />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App

import { Outlet } from 'react-router-dom'
import { CoderBackground } from '@/components/common/CoderBackground'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function MainLayout() {
  return (
    <div className="relative min-h-screen flex flex-col bg-grid-pattern overflow-x-clip">
      <CoderBackground />
      <Navbar />
      <main className="relative z-10 flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

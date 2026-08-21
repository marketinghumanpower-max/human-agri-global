import { Outlet } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const MainLayout = () => {
  return (
    <div className="bg-surface-container-lowest text-on-surface font-sans antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container text-[16px] md:text-[18px] min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}


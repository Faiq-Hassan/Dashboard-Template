import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/Sidebar'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { useFlowbiteReinit } from '@/hooks/useFlowbiteReinit'

export default function DashboardLayout() {
  useFlowbiteReinit()

  return (
    <>
      <Sidebar />
      <main className="dashboard-main">
        <Navbar />
        <div className="dashboard-main-body">
          <Outlet />
        </div>
        <Footer />
      </main>
    </>
  )
}

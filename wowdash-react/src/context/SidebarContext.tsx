import { createContext, useContext, ReactNode } from 'react'
import { useSidebar } from '@/hooks/useSidebar'

interface SidebarContextType {
  isCollapsed: boolean
  isMobileOpen: boolean
  openSubmenu: string | null
  toggleCollapse: () => void
  toggleMobile: () => void
  closeMobile: () => void
  toggleSubmenu: (menuId: string) => void
}

const SidebarContext = createContext<SidebarContextType>({
  isCollapsed: false,
  isMobileOpen: false,
  openSubmenu: null,
  toggleCollapse: () => {},
  toggleMobile: () => {},
  closeMobile: () => {},
  toggleSubmenu: () => {},
})

export function SidebarProvider({ children }: { children: ReactNode }) {
  const sidebar = useSidebar()
  return (
    <SidebarContext.Provider value={sidebar}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebarContext() {
  return useContext(SidebarContext)
}

import { useState, useCallback } from 'react'

export function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)

  const toggleCollapse = useCallback(() => {
    setIsCollapsed(prev => !prev)
    document.querySelector('.sidebar')?.classList.toggle('sidebar-open')
  }, [])

  const toggleMobile = useCallback(() => {
    setIsMobileOpen(prev => !prev)
    document.querySelector('.sidebar')?.classList.toggle('sidebar-open')
  }, [])

  const closeMobile = useCallback(() => {
    setIsMobileOpen(false)
    document.querySelector('.sidebar')?.classList.remove('sidebar-open')
  }, [])

  const toggleSubmenu = useCallback((menuId: string) => {
    setOpenSubmenu(prev => (prev === menuId ? null : menuId))
  }, [])

  return {
    isCollapsed,
    isMobileOpen,
    openSubmenu,
    toggleCollapse,
    toggleMobile,
    closeMobile,
    toggleSubmenu,
  }
}

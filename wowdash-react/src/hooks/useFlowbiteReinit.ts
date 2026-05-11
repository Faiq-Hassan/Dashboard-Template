import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useFlowbiteReinit() {
  const location = useLocation()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window.initFlowbite === 'function') {
        window.initFlowbite()
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [location.pathname])
}

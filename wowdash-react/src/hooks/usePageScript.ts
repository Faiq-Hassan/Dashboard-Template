import { useEffect } from 'react'

export function usePageScript(src: string | string[]) {
  useEffect(() => {
    const srcs = Array.isArray(src) ? src : [src]
    const scripts: HTMLScriptElement[] = []

    srcs.forEach(s => {
      const script = document.createElement('script')
      script.src = s
      script.async = false
      document.body.appendChild(script)
      scripts.push(script)
    })

    return () => {
      scripts.forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script)
        }
      })
    }
  }, [src])
}

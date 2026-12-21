import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Route changes scroll to top; hash links scroll to their section once it has rendered.
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); return }
    let tries = 0
    const id = window.setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); window.clearInterval(id) }
      else if (++tries > 20) window.clearInterval(id)
    }, 60)
    return () => window.clearInterval(id)
  }, [pathname, hash])
  return null
}

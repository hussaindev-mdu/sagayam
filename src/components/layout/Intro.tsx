import { useEffect, useState } from 'react'
import { Crown } from '../common/Crown'
import { hotel } from '../../data/hotel'

const KEY = 'sagayam-intro-seen'
const seen = () => { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }

// ~1.5s brand moment, once per browser session. Content underneath is already rendered: no artificial wait.
export function Intro() {
  const [show, setShow] = useState(() => !seen() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!show) return
    try { sessionStorage.setItem(KEY, '1') } catch { /* ignore */ }
    const id = window.setTimeout(() => setShow(false), 1500)
    return () => window.clearTimeout(id)
  }, [show])
  if (!show) return null
  return (
    <div className="intro pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-burgundy" aria-hidden="true">
      <Crown className="i-crown h-16 w-24 text-gold" />
      <p className="i-word display mt-5 text-[2.2rem] text-ivory">{hotel.name}</p>
      <p className="i-tag tracked mt-3 !tracking-[.6em] text-gold-light">STAY ROYAL</p>
    </div>
  )
}

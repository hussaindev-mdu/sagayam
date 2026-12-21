import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Gentle parallax on capable desktop pointers only. Native scrolling is never hijacked.
export function Parallax({ children, amount = 9, className = '' }: { children: ReactNode; amount?: number; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!wrap.current || !inner.current) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(inner.current, { yPercent: -amount }, {
        yPercent: amount, ease: 'none',
        scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, [amount])
  return (
    <div ref={wrap} className={`absolute inset-0 overflow-hidden ${className}`}>
      <div ref={inner} className="absolute left-0 right-0 -top-[12%] -bottom-[12%]">{children}</div>
    </div>
  )
}

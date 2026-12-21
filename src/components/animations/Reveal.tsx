import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

type Props = { as?: ElementType; delay?: number; clip?: boolean; className?: string; children?: ReactNode }

// Adds .in once visible. Content stays visible with no JS (see html.js in CSS) and with reduced motion.
export function Reveal({ as: Tag = 'div', delay = 0, clip, className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px', threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`${clip ? 'clip' : 'reveal'} ${className}`} style={{ '--d': `${delay}s` } as React.CSSProperties}>{children}</Tag>
}

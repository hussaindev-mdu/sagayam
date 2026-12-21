import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Img } from '../../data/images'
import { useDialog } from '../../hooks/useDialog'
import { useLang } from '../../i18n'

type Props = { items: Img[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const { t } = useLang()
  const open = index !== null
  const ref = useDialog<HTMLDivElement>(open, onClose)
  const n = items.length
  const go = useCallback((d: number) => { if (index !== null) onIndex((index + d + n) % n) }, [index, n, onIndex])
  const start = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [open, go])

  // preload neighbours so navigation feels instant
  useEffect(() => {
    if (index === null) return
    ;[1, -1].forEach((d) => { const i = new Image(); i.src = items[(index + d + n) % n].src })
  }, [index, items, n])

  if (!open) return null
  const img = items[index]
  const btn = 'absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-gold/50 bg-wine/60 text-gold-light transition-colors hover:bg-gold hover:text-burgundy'
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={t('lb.label')} tabIndex={-1}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-wine/95 text-ivory"
      onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY } }}
      onPointerUp={(e) => {
        const s = start.current; start.current = null
        if (!s) return
        const dx = e.clientX - s.x, dy = e.clientY - s.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1)
      }}
      style={{ touchAction: 'pan-y' }}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4" style={{ paddingTop: 'calc(var(--sat) + 1rem)' }}>
        <p className="tracked text-gold-light" aria-live="polite">{t('lb.count', { a: index + 1, b: n })}</p>
        <button type="button" onClick={onClose} aria-label={t('lb.close')} className="grid h-11 w-11 place-items-center text-gold-light hover:text-ivory"><X size={26} strokeWidth={1.25} /></button>
      </div>
      <button type="button" className={`${btn} left-3 sm:left-6`} onClick={() => go(-1)} aria-label={t('lb.prev')}><ChevronLeft size={22} strokeWidth={1.25} /></button>
      <button type="button" className={`${btn} right-3 sm:right-6`} onClick={() => go(1)} aria-label={t('lb.next')}><ChevronRight size={22} strokeWidth={1.25} /></button>
      <img key={img.src} src={img.src} alt={img.alt} draggable={false}
        className="photo max-h-[84svh] max-w-[92vw] select-none object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)] lg:max-w-[84vw]" style={{ animation: 'rise .5s var(--ease-out-expo)' }} />
    </div>
  )
}

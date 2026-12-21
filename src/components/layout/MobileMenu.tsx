import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { Crown } from '../common/Crown'
import { navItems } from './nav'
import { hotel } from '../../data/hotel'
import { useLang } from '../../i18n'
import { useDialog } from '../../hooks/useDialog'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang()
  const ref = useDialog<HTMLDivElement>(open, onClose)
  return (
    <div
      id="mobile-menu" ref={ref} role="dialog" aria-modal="true" aria-label={t('nav.menu')} aria-hidden={!open}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-burgundy text-ivory xl:hidden"
      style={{
        clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)', visibility: open ? 'visible' : 'hidden',
        transition: `clip-path .7s var(--ease-out-expo), visibility 0s linear ${open ? '0s' : '.7s'}`,
        padding: 'calc(var(--sat) + 6.5rem) var(--gutter) calc(var(--sab) + 1.75rem)',
      }}
    >
      <Crown weight={1} className="pointer-events-none absolute -right-10 top-24 h-72 w-80 text-gold opacity-[.14]" />
      <nav aria-label={t('nav.main')} className="relative">
        <ul>
          {navItems.map((n, i) => (
            <li key={n.key} className="border-b border-gold/20" style={{ opacity: open ? 1 : 0, transform: open ? 'none' : 'translateY(18px)', transition: `opacity .6s ease ${0.15 + i * 0.06}s, transform .7s var(--ease-out-expo) ${0.15 + i * 0.06}s` }}>
              <Link to={n.to} onClick={onClose} className="display flex items-baseline justify-between py-3.5 text-[clamp(2rem,8.5vw,3rem)]">
                <span>{t(n.key)}</span><span aria-hidden className="tracked !text-[.6rem] text-gold">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative mt-auto pt-8">
        <p className="tracked mb-3 text-gold-light">{t('contact.book')}</p>
        {hotel.phones.map((p) => (
          <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-3 py-1.5 text-lg"><Phone size={18} strokeWidth={1.25} className="text-gold" />{p.display}</a>
        ))}
      </div>
    </div>
  )
}

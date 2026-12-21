import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '../common/Logo'
import { MobileMenu } from './MobileMenu'
import { navItems } from './nav'
import { useLang } from '../../i18n'
import { useBooking } from '../../hooks/useBooking'

export function Header() {
  const { t } = useLang()
  const { openEnquiry } = useBooking()
  const { pathname, hash } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 48)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setMenu(false), [pathname, hash])

  const light = scrolled && !menu
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/'))

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,height,border-color,color] duration-500 ${
          light ? 'on-light light-focus bg-ivory/95 text-burgundy border-gold/40 backdrop-blur-sm' : 'text-ivory border-transparent'
        }`}
        style={{ paddingTop: 'var(--sat)' }}
      >
        <div className={`mx-auto flex max-w-[1600px] items-center justify-between px-[var(--gutter)] transition-[height] duration-500 ${scrolled ? 'h-[68px]' : 'h-[84px]'}`}>
          <Logo tone={light ? 'dark' : 'light'} compact={scrolled} />
          <nav aria-label={t('nav.main')} className="hidden xl:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {navItems.map((n) => (
                <li key={n.key}>
                  <Link to={n.to} aria-current={isActive(n.to) ? 'page' : undefined}
                    className={`ulink text-[.8rem] font-semibold tracking-[.12em] uppercase ${isActive(n.to) ? 'text-gold' : ''} ${light && isActive(n.to) ? '!text-maroon' : ''}`}>
                    {t(n.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            <button type="button" onClick={() => openEnquiry()} className={`btn !min-h-10 !px-3 !text-[.66rem] !tracking-[.14em] min-[400px]:!px-4 sm:!min-h-11 sm:!px-6 sm:!text-[.74rem] sm:!tracking-[.2em] ${light ? 'btn-ink' : 'btn-gold'}`}>{t('nav.enquire')}</button>
            <button type="button" className="burger -mr-2 p-2 xl:hidden" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? t('nav.close') : t('nav.menu')} onClick={() => setMenu((m) => !m)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}

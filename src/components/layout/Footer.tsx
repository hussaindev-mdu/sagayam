import { ArrowUp, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from '../common/Logo'
import { navItems } from './nav'
import { rooms } from '../../data/rooms'
import { hotel, hotelDirections } from '../../data/hotel'
import { useLang } from '../../i18n'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-wine text-ivory/80" style={{ paddingBottom: 'var(--sab)' }}>
      <div className="mx-auto max-w-[1600px] px-[var(--gutter)] pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[.95rem] leading-relaxed">{t('footer.intro')}</p>
          </div>
          <nav aria-label={t('footer.nav')} className="md:col-span-2">
            <h2 className="tracked mb-4 text-gold-light">{t('footer.nav')}</h2>
            <ul className="space-y-2">{navItems.map((n) => <li key={n.key}><Link to={n.to} className="ulink text-sm">{t(n.key)}</Link></li>)}</ul>
          </nav>
          <nav aria-label={t('footer.stay')} className="md:col-span-2">
            <h2 className="tracked mb-4 text-gold-light">{t('footer.stay')}</h2>
            <ul className="space-y-2">{rooms.map((r) => <li key={r.slug}><Link to={`/rooms/${r.slug}`} className="ulink text-sm">{t(r.nameKey as never)}</Link></li>)}</ul>
          </nav>
          <div className="md:col-span-4">
            <h2 className="tracked mb-4 text-gold-light">{t('footer.visit')}</h2>
            <address className="text-sm not-italic leading-relaxed">{hotel.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <div className="mt-4 space-y-1">
              {hotel.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 text-sm hover:text-gold-light"><Phone size={15} strokeWidth={1.25} className="text-gold" />{p.display}</a>)}
            </div>
            <a href={hotelDirections} target="_blank" rel="noopener noreferrer" className="ulink mt-4 inline-block text-sm text-gold-light">{t('contact.dir')}</a>
          </div>
        </div>
        <div className="gold-rule mt-14" />
        <div className="mt-6 flex flex-col gap-4 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <div>
            <p>© {new Date().getFullYear()} {hotel.name}. {t('footer.rights')}</p>
            {hotel.imagesAreIllustrative && <p className="mt-1">{t('footer.demo')} {t('gal.credit')}</p>}
          </div>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="btn btn-light !min-h-10 self-start !px-4 md:self-auto">
            <ArrowUp size={15} strokeWidth={1.5} />{t('footer.top')}
          </button>
        </div>
      </div>
    </footer>
  )
}

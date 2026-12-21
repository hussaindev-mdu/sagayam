import { useState } from 'react'
import { Copy, Check, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { Crown } from '../components/common/Crown'
import { Photo } from '../components/common/Photo'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { hotel, hotelDirections, hotelMapSearch } from '../data/hotel'
import { images } from '../data/images'
import { useLang } from '../i18n'
import { whatsappPlain } from '../utils/whatsapp'

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(hotel.address.oneLine); setCopied(true); window.setTimeout(() => setCopied(false), 2200) }
    catch { window.prompt(t('contact.addr'), hotel.address.oneLine) }
  }
  return (
    <section id="contact" className="on-light light-focus grid bg-ivory lg:grid-cols-2">
      <div className="px-[var(--gutter)] py-20 lg:py-32 lg:pl-[max(var(--gutter),calc((100vw-1500px)/2+var(--gutter)))] lg:pr-16">
        <div className="max-w-xl">
          {showHeading && <Reveal><h2 className="display h-section text-burgundy"><Rich text={t('contact.h')} /></h2></Reveal>}
          <Reveal delay={0.08} className={showHeading ? 'mt-10' : ''}>
            <p className="display text-3xl text-burgundy">{hotel.name}</p>
            <address className="mt-4 not-italic leading-relaxed text-charcoal/90">{hotel.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          </Reveal>
          <Reveal delay={0.14} className="mt-9">
            <p className="tracked mb-3 text-maroon">{t('contact.book')}</p>
            <ul className="space-y-1">
              {hotel.phones.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="display ulink inline-flex items-center gap-3 text-[1.9rem] text-burgundy"><Phone size={20} strokeWidth={1.2} className="text-maroon" />{p.display}</a></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 grid gap-3 sm:grid-cols-2">
            <a href={`tel:${hotel.phones[0].tel}`} className="btn btn-wine"><Phone size={16} strokeWidth={1.5} />{t('contact.call')}</a>
            {hotel.whatsapp.enabled && <a href={whatsappPlain()} target="_blank" rel="noopener noreferrer" className="btn btn-ink"><MessageCircle size={16} strokeWidth={1.5} />{t('contact.wa')}</a>}
            <a href={hotelDirections} target="_blank" rel="noopener noreferrer" className="btn btn-ink"><Navigation size={16} strokeWidth={1.5} />{t('contact.dir')}</a>
            <button type="button" onClick={copy} className="btn btn-ink">{copied ? <Check size={16} strokeWidth={1.75} /> : <Copy size={16} strokeWidth={1.5} />}{t('contact.copy')}</button>
          </Reveal>
          <p className="mt-3 h-5 text-sm text-maroon" role="status" aria-live="polite">{copied ? t('contact.copied') : ''}</p>
        </div>
      </div>
      <div className="relative min-h-[28rem] overflow-hidden bg-wine text-ivory">
        {hotel.map.embedUrl ? (
          <>
            <iframe title={`${hotel.name} map`} src={hotel.map.embedUrl} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={hotelMapSearch} target="_blank" rel="noopener noreferrer" className="btn btn-wine absolute bottom-4 left-4 !min-h-10 shadow-lg">{t('contact.open')}</a>
          </>
        ) : (
          <>
            <Photo img={images.beachDay} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(72,21,21,.55),rgba(33,9,9,.92))]" />
            <Crown weight={1} className="pointer-events-none absolute -right-16 top-8 h-80 w-96 text-gold opacity-[.16]" />
            <div className="relative flex h-full min-h-[28rem] flex-col justify-end p-8 sm:p-12 lg:p-16">
              <MapPin size={34} strokeWidth={1} className="text-gold" aria-hidden />
              <h3 className="display h-sub mt-4">{t('contact.locH')}</h3>
              <p className="mt-3 max-w-sm text-ivory/85">{hotel.address.oneLine}</p>
              <p className="mt-2 max-w-sm text-sm text-ivory/70">{t('contact.locP')}</p>
              <a href={hotelMapSearch} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8 self-start">{t('contact.open')}</a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

import { MessageCircle, Phone } from 'lucide-react'
import { Crown } from '../components/common/Crown'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { hotel } from '../data/hotel'
import { useLang } from '../i18n'
import { useBooking } from '../hooks/useBooking'
import { whatsappPlain } from '../utils/whatsapp'

const pattern = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 64 48'><g fill='none' stroke='#C9A45C' stroke-width='1.2' stroke-linejoin='round'><path d='M9 36 5 15l14 10L32 7l13 18 14-10-4 21Z'/><path d='M9 41h46'/></g></svg>`)}")`

export function FinalCTA() {
  const { t } = useLang()
  const { openEnquiry } = useBooking()
  return (
    <section className="relative overflow-hidden bg-burgundy py-28 text-center text-ivory lg:py-40">
      <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: pattern, backgroundSize: '120px 120px' }} aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#310c0c_85%)]" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-[var(--gutter)]">
        <Reveal><Crown className="mx-auto h-14 w-[4.5rem] text-gold" /></Reveal>
        <Reveal delay={0.08}><h2 className="display h-hero mt-8"><Rich text={t('cta.h')} /></h2></Reveal>
        <Reveal delay={0.16}><p className="lede mx-auto mt-6 text-ivory/80">{t('cta.p')}</p></Reveal>
        <Reveal delay={0.24} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {hotel.whatsapp.enabled ? (
            <a href={whatsappPlain()} target="_blank" rel="noopener noreferrer" className="btn btn-solid w-full sm:w-auto"><MessageCircle size={17} strokeWidth={1.75} />{t('cta.wa')}</a>
          ) : (
            <button type="button" onClick={() => openEnquiry()} className="btn btn-solid w-full sm:w-auto">{t('nav.enquire')}</button>
          )}
          <a href={`tel:${hotel.phones[0].tel}`} className="btn btn-gold w-full sm:w-auto"><Phone size={16} strokeWidth={1.5} />{t('cta.call')}</a>
        </Reveal>
      </div>
    </section>
  )
}

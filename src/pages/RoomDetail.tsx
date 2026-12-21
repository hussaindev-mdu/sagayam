import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { PageHeader } from '../components/layout/PageHeader'
import { EnquiryForm } from '../components/booking/EnquiryForm'
import { Photo } from '../components/common/Photo'
import { Reveal } from '../components/animations/Reveal'
import { Lightbox } from '../components/gallery/Lightbox'
import { FinalCTA } from '../sections/FinalCTA'
import { rooms } from '../data/rooms'
import { hotel } from '../data/hotel'
import { useLang } from '../i18n'
import { useBooking } from '../hooks/useBooking'
import { useEffect } from 'react'
import NotFound from './NotFound'

export default function RoomDetail() {
  const { slug } = useParams()
  const { t } = useLang()
  const { update } = useBooking()
  const [lb, setLb] = useState<number | null>(null)
  const room = rooms.find((r) => r.slug === slug)
  // Pre-select the matching accommodation type so the WhatsApp message names it.
  useEffect(() => { if (room) update({ stay: room.type }) }, [room, update])
  if (!room) return <NotFound />
  const name = t(room.nameKey as never)
  const other = rooms.find((r) => r.slug !== room.slug)!
  return (
    <>
      <PageHeader title={name} lead={t(room.descKey as never)} img={room.photos[0]} />
      <section className="on-light light-focus bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] px-[var(--gutter)]">
          <h2 className="sr-only">{t('rooms.gallery')}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-2">
            {room.photos.map((p, i) => (
              <li key={p.src} className={i === 0 ? 'sm:col-span-2 lg:col-span-4 lg:row-span-2' : 'lg:col-span-2'}>
                <Reveal clip delay={i * 0.08} className="group relative aspect-[16/10] overflow-hidden bg-cream lg:aspect-auto lg:h-full lg:min-h-[14rem]">
                  <button type="button" onClick={() => setLb(i)} aria-label={t('gal.open', { n: i + 1 })} className="absolute inset-0 z-10 cursor-zoom-in" />
                  <Photo img={p} sizes={i === 0 ? '(min-width:1024px) 66vw, 100vw' : '(min-width:1024px) 33vw, 50vw'} className="transition-transform duration-[1400ms] group-hover:scale-[1.05]" />
                </Reveal>
              </li>
            ))}
          </ul>
          {hotel.imagesAreIllustrative && <p className="mt-4 text-xs text-muted">{t('rooms.notice')}</p>}
        </div>
      </section>
      <section className="on-light light-focus bg-cream py-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-[var(--gutter)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><p className="lede">{t(room.longKey as never)}</p></Reveal>
            <Reveal delay={0.1}><p className="mt-8 inline-block border-y border-gold/60 py-2 text-[.78rem] font-semibold uppercase tracking-[.16em] text-maroon">{t('rooms.rates')}</p></Reveal>
            <Reveal delay={0.16} className="mt-10">
              <p className="tracked mb-3 text-maroon">{t('rooms.callDirect')}</p>
              {hotel.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="display ulink mb-1 flex items-center gap-3 text-[1.8rem] text-burgundy"><Phone size={19} strokeWidth={1.2} className="text-maroon" />{p.display}</a>)}
            </Reveal>
            <Reveal delay={0.22} className="mt-12 border-t border-gold/50 pt-6">
              <p className="tracked mb-2 text-muted">{t('rooms.other')}</p>
              <Link to={`/rooms/${other.slug}`} className="display ulink text-3xl text-burgundy">{t(other.nameKey as never)}</Link>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-gold/50 bg-ivory p-6 sm:p-10">
              <h2 className="display h-sub text-burgundy">{t('rooms.formH', { name })}</h2>
              <p className="mb-7 mt-2 text-sm text-muted">{t('rooms.formP')}</p>
              <EnquiryForm idPrefix="room" />
            </div>
          </div>
        </div>
      </section>
      <FinalCTA />
      <Lightbox items={room.photos} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </>
  )
}

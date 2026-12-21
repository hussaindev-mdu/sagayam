import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Photo } from './Photo'
import { Reveal } from '../animations/Reveal'
import { Lightbox } from '../gallery/Lightbox'
import type { Room } from '../../data/rooms'
import { hotel } from '../../data/hotel'
import { useLang } from '../../i18n'
import { useBooking } from '../../hooks/useBooking'

export function RoomBlock({ room, reverse }: { room: Room; reverse?: boolean }) {
  const { t } = useLang()
  const { openEnquiry } = useBooking()
  const [active, setActive] = useState(0)
  const [lb, setLb] = useState<number | null>(null)
  const name = t(room.nameKey as never)
  return (
    <article className="mx-auto grid max-w-[1500px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-[var(--gutter)] lg:grid-cols-12 lg:gap-16" aria-labelledby={`room-${room.slug}`}>
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <Reveal clip>
          <div className="relative aspect-[4/3] overflow-hidden bg-cream sm:aspect-[16/11]">
            {room.photos.map((p, i) => (
              <div key={p.src} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={i !== active}>
                <Photo img={p} sizes="(min-width:1024px) 58vw, 100vw" />
              </div>
            ))}
            <button type="button" onClick={() => setLb(active)} className="absolute inset-0 cursor-zoom-in" aria-label={`${name}: ${t('gal.open', { n: active + 1 })}`} />
            {hotel.imagesAreIllustrative && <span className="pointer-events-none absolute bottom-3 left-3 bg-wine/70 px-2.5 py-1 text-[.62rem] font-semibold uppercase tracking-[.2em] text-ivory">{t('hero.illustrative')}</span>}
          </div>
        </Reveal>
        <div className="mt-3 flex gap-3 overflow-x-auto" role="group" aria-label={`${name} photos`}>
          {room.photos.map((p, i) => (
            <button key={p.src} type="button" onClick={() => setActive(i)} aria-label={t('rooms.view', { n: i + 1 })} aria-pressed={i === active}
              className={`relative h-16 w-24 flex-none overflow-hidden border transition-all sm:h-20 sm:w-32 ${i === active ? 'border-maroon opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <Photo img={p} sizes="128px" alt="" />
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <Reveal><p className="flex items-center gap-4 text-maroon"><span className="display text-4xl">{room.index}</span><span className="h-px w-14 bg-gold" aria-hidden /></p></Reveal>
        <Reveal delay={0.06}><h3 id={`room-${room.slug}`} className="display h-section mt-4 text-burgundy">{name}</h3></Reveal>
        <Reveal delay={0.12}><p className="lede mt-5">{t(room.descKey as never)}</p></Reveal>
        <Reveal delay={0.16}><p className="mt-6 inline-block border-y border-gold/60 py-2 text-[.78rem] font-semibold uppercase tracking-[.16em] text-maroon">{t('rooms.rates')}</p></Reveal>
        <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
          <Link to={`/rooms/${room.slug}`} className="btn btn-ink">{t('rooms.details')}</Link>
          <button type="button" onClick={() => openEnquiry(room.type)} className="btn btn-wine">{t('rooms.enquire')}</button>
        </Reveal>
      </div>
      <Lightbox items={room.photos} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </article>
  )
}

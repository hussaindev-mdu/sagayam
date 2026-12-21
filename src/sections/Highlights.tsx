import { BedDouble, Home, MessageCircle, Waves } from 'lucide-react'
import { Reveal } from '../components/animations/Reveal'
import { hotel } from '../data/hotel'
import { useLang, type Key } from '../i18n'

const items: { icon: typeof Waves; t: Key; p: Key }[] = [
  { icon: Waves, t: 'hl.sea', p: 'hl.seaP' },
  { icon: BedDouble, t: 'hl.rooms', p: 'hl.roomsP' },
  { icon: Home, t: 'hl.cottage', p: 'hl.cottageP' },
  { icon: MessageCircle, t: 'hl.direct', p: 'hl.directP' },
]

export function Highlights() {
  const { t } = useLang()
  const amen = hotel.showAmenities ? hotel.amenities.filter((a) => a.confirmed) : []
  return (
    <section className="on-light light-focus bg-ivory py-20 lg:py-28" aria-label="Highlights">
      <div className="mx-auto max-w-[1400px] px-[var(--gutter)]">
        <ul className="grid grid-cols-2 border-y border-gold/60 lg:grid-cols-4">
          {items.map(({ icon: Icon, t: k, p }, i) => (
            <li key={k} className={`border-gold/40 px-3 py-10 text-center lg:border-b-0 lg:border-r-0 lg:px-8 lg:py-14 ${i < 2 ? 'border-b' : ''} ${i % 2 === 0 ? 'border-r' : ''} ${i > 0 ? 'lg:border-l' : ''}`}>
              <Reveal delay={i * 0.08}>
                <Icon size={38} strokeWidth={0.9} className="mx-auto text-maroon" aria-hidden />
                <h3 className="display mt-5 text-[1.55rem] text-burgundy sm:text-[1.9rem]">{t(k)}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">{t(p)}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        {amen.length > 0 && (
          <div className="mt-16">
            <h3 className="display h-sub mb-6 text-burgundy">{t('amen.h')}</h3>
            <ul className="flex flex-wrap gap-x-10 gap-y-3 text-sm">{amen.map((a) => <li key={a.id}>{t(`amen.${a.id}` as Key)}</li>)}</ul>
          </div>
        )}
      </div>
    </section>
  )
}

import { RoomBlock } from '../components/common/RoomBlock'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { rooms } from '../data/rooms'
import { useLang } from '../i18n'

export function Accommodation({ withHeading = true }: { withHeading?: boolean }) {
  const { t } = useLang()
  return (
    <section id="rooms" className="on-light light-focus bg-cream py-24 lg:py-36">
      {withHeading && (
        <div className="mx-auto mb-16 grid max-w-[1500px] gap-6 px-[var(--gutter)] lg:mb-24 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7"><h2 className="display h-section text-burgundy"><Rich text={t('rooms.h')} /></h2></Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9"><p className="lede">{t('rooms.p')}</p></Reveal>
        </div>
      )}
      <div className="space-y-24 lg:space-y-36">
        {rooms.map((r, i) => <RoomBlock key={r.slug} room={r} reverse={i % 2 === 1} />)}
      </div>
    </section>
  )
}

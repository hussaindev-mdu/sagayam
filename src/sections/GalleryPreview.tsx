import { Link } from 'react-router-dom'
import { GalleryGrid } from '../components/gallery/GalleryGrid'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { gallery } from '../data/gallery'
import { useLang } from '../i18n'

export function GalleryPreview() {
  const { t } = useLang()
  const ids = ['g1', 'g4', 'g3', 'g6', 'g5', 'g8', 'g7', 'g10']
  return (
    <section id="gallery" className="on-light light-focus bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-[var(--gutter)]">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal><h2 className="display h-section text-burgundy"><Rich text={t('gal.h')} /></h2><p className="lede mt-4">{t('gal.p')}</p></Reveal>
          <Reveal delay={0.1}><Link to="/gallery" className="btn btn-ink">{t('gal.view')}</Link></Reveal>
        </div>
        <GalleryGrid items={gallery.filter((g) => ids.includes(g.id))} filters={false} />
      </div>
    </section>
  )
}

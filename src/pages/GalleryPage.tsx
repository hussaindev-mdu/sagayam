import { PageHeader } from '../components/layout/PageHeader'
import { GalleryGrid } from '../components/gallery/GalleryGrid'
import { FinalCTA } from '../sections/FinalCTA'
import { images } from '../data/images'
import { useLang } from '../i18n'

export default function GalleryPage() {
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t('gal.pageH')} lead={t('gal.pageP')} img={images.beachDay} />
      <section className="on-light light-focus bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1500px] px-[var(--gutter)]">
          <GalleryGrid />
          <p className="mt-6 text-xs text-muted">{t('gal.credit')}</p>
        </div>
      </section>
      <FinalCTA />
    </>
  )
}

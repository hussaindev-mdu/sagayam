import { Parallax } from '../components/animations/Parallax'
import { Photo } from '../components/common/Photo'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { images } from '../data/images'
import { useLang } from '../i18n'
import { useBooking } from '../hooks/useBooking'

export function SignaturePause() {
  const { t } = useLang()
  const { openEnquiry } = useBooking()
  return (
    <section className="relative flex min-h-[82svh] items-center justify-center overflow-hidden bg-wine text-center text-ivory" aria-label={t('pause.p')}>
      <Parallax><Photo img={images.beachDusk} sizes="100vw" /></Parallax>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(33,9,9,.4),rgba(33,9,9,.72))]" />
      <div className="relative px-[var(--gutter)] py-28">
        <Reveal><div className="mx-auto mb-8 h-14 w-px bg-gold" aria-hidden /></Reveal>
        <Reveal delay={0.08}><h2 className="display h-hero"><Rich text={t('pause.h')} /></h2></Reveal>
        <Reveal delay={0.18}><p className="lede mx-auto mt-7 text-ivory/85">{t('pause.p')}</p></Reveal>
        <Reveal delay={0.26} className="mt-10"><button type="button" onClick={() => openEnquiry()} className="btn btn-gold">{t('pause.cta')}</button></Reveal>
      </div>
    </section>
  )
}

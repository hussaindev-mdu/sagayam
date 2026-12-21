import { Link } from 'react-router-dom'
import { Crown } from '../components/common/Crown'
import { Photo } from '../components/common/Photo'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { images } from '../data/images'
import { useLang } from '../i18n'

export function OurStory() {
  const { t } = useLang()
  return (
    <section id="story" className="on-light light-focus relative overflow-hidden bg-ivory py-24 lg:py-36">
      <Crown weight={1} className="pointer-events-none absolute -right-24 top-10 h-[34rem] w-[40rem] text-maroon opacity-[.09]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-[var(--gutter)] lg:grid-cols-12 lg:gap-12">
        <div className="relative pb-24 lg:col-span-6 lg:pb-16">
          <div className="absolute -left-3 -top-3 hidden h-full w-[78%] border border-gold sm:block lg:-left-5 lg:-top-5" aria-hidden />
          <Reveal clip className="relative aspect-[4/5] w-[82%] max-w-[34rem] overflow-hidden bg-cream">
            <Photo img={images.beachDay} sizes="(min-width:1024px) 34vw, 82vw" />
          </Reveal>
          <Reveal clip delay={0.25} className="absolute -bottom-0 right-0 aspect-[4/3] w-[54%] max-w-[22rem] overflow-hidden border-[6px] border-ivory bg-cream shadow-[0_20px_40px_-20px_rgba(33,9,9,.5)]">
            <Photo img={images.roomBed} sizes="(min-width:1024px) 20vw, 50vw" />
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal><p className="tracked text-maroon">{t('story.label')}</p></Reveal>
          <Reveal delay={0.08}><h2 className="display h-section mt-5 text-burgundy"><Rich text={t('story.h')} /></h2></Reveal>
          <Reveal delay={0.14}><div className="gold-rule my-8 w-24" /></Reveal>
          <Reveal delay={0.18}><p className="lede text-charcoal/90">{t('story.p1')}</p></Reveal>
          <Reveal delay={0.24}><p className="lede mt-5 text-charcoal/90">{t('story.p2')}</p></Reveal>
          <Reveal delay={0.3} className="mt-10"><Link to="/rooms" className="btn btn-ink">{t('story.cta')}</Link></Reveal>
        </div>
      </div>
    </section>
  )
}

import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Photo } from '../components/common/Photo'
import { Rich } from '../components/common/Rich'
import { BookingBar } from '../components/booking/BookingBar'
import { images } from '../data/images'
import { hotel } from '../data/hotel'
import { useLang, type Key } from '../i18n'
import { useBooking } from '../hooks/useBooking'
import { useReducedMotion } from '../hooks/useReducedMotion'

const slides = [
  { img: images.twinB, n: 's1', to: '/rooms' },
  { img: images.roomBed, n: 's2', to: '/rooms' },
  { img: images.beachDusk, n: 's3', to: '/explore' },
] as const

export function Hero() {
  const { t } = useLang()
  const { openEnquiry } = useBooking()
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const autoplay = !paused && !reduce
  const go = useCallback((d: number) => setI((v) => (v + d + slides.length) % slides.length), [])

  useEffect(() => {
    if (!autoplay) return
    const id = window.setInterval(() => { if (!document.hidden) go(1) }, 7500)
    return () => window.clearInterval(id)
  }, [autoplay, go, i])

  const k = (s: string) => `hero.${slides[i].n}.${s}` as Key
  const ctrl = 'grid h-11 w-11 place-items-center border border-ivory/40 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-burgundy'

  return (
    <section aria-roledescription="carousel" aria-label={t('nav.home')}>
      <div className="relative h-[88svh] min-h-[600px] overflow-hidden bg-wine text-ivory xl:h-[calc(100svh-3.5rem)] xl:min-h-[640px] xl:max-h-[960px]">
        {slides.map((s, idx) => (
          <div key={s.n} className={`hero-slide absolute inset-0 ${idx === i ? 'active' : ''}`} aria-hidden={idx !== i} role="group" aria-roledescription="slide" aria-label={`${idx + 1} / ${slides.length}`}>
            <Photo img={s.img} priority={idx === 0} sizes="100vw" className="origin-center will-change-transform" />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(33,9,9,.55)_0%,rgba(33,9,9,.08)_30%,rgba(33,9,9,.4)_66%,rgba(33,9,9,.85)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(33,9,9,.5),transparent_58%)]" />

        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-[var(--gutter)] pb-24 xl:pb-[9.5rem]">
          <div key={i} className="hero-copy max-w-[52rem]" aria-live={autoplay ? 'off' : 'polite'}>
            <div className="hero-line mb-6 h-px w-20 bg-gold" />
            <p className="tracked text-gold-light">{t(k('eyebrow'))}</p>
            <h1 className="display h-hero mt-5"><Rich text={t(k('h'))} /></h1>
            <p className="lede mt-6 text-ivory/85">{t(k('p'))}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={slides[i].to} className="btn btn-solid">{t(k('cta'))}</Link>
              {i === 0 && <button type="button" onClick={() => openEnquiry()} className="btn btn-gold">{t('hero.s1.cta2')}</button>}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-[var(--gutter)] bottom-6 flex items-center justify-between xl:bottom-[8.5rem] xl:left-auto xl:right-[var(--gutter)] xl:flex-col xl:items-end xl:gap-4">
          {hotel.imagesAreIllustrative && <p className="hidden text-[.66rem] font-semibold uppercase tracking-[.22em] text-ivory/70 xl:block">{t('hero.illustrative')}</p>}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" role="group" aria-label="Slides">
              {slides.map((s, idx) => (
                <button key={s.n} type="button" aria-label={t('hero.goto', { n: idx + 1 })} aria-current={idx === i} onClick={() => setI(idx)} className="group grid h-11 w-8 place-items-center">
                  <span className={`block h-px transition-all duration-700 ${idx === i ? 'w-8 bg-gold' : 'w-4 bg-ivory/55 group-hover:bg-ivory'}`} style={{ height: 2 }} />
                </button>
              ))}
            </div>
            <button type="button" className={ctrl} onClick={() => go(-1)} aria-label={t('hero.prev')}><ChevronLeft size={19} strokeWidth={1.25} /></button>
            <button type="button" className={ctrl} onClick={() => go(1)} aria-label={t('hero.next')}><ChevronRight size={19} strokeWidth={1.25} /></button>
            {!reduce && <button type="button" className={ctrl} onClick={() => setPaused((p) => !p)} aria-label={paused ? t('hero.play') : t('hero.pause')}>{paused ? <Play size={16} strokeWidth={1.5} /> : <Pause size={16} strokeWidth={1.5} />}</button>}
          </div>
        </div>

        <a href="#story" aria-label={t('hero.scroll')} className="absolute bottom-10 left-5 hidden items-center gap-3 text-[.62rem] font-semibold uppercase tracking-[.3em] text-ivory/70 xl:flex xl:[writing-mode:vertical-rl]" style={{ bottom: '8.5rem', left: 'calc(var(--gutter) / 2 - .5rem)' }}>
          {t('hero.scroll')}<span className="h-12 w-px bg-gold" />
        </a>
      </div>
      <div className="relative z-10 px-[var(--gutter)] pt-6 xl:-mt-14 xl:pt-0">
        <BookingBar />
      </div>
    </section>
  )
}

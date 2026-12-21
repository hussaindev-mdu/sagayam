import { ArrowUpRight } from 'lucide-react'
import { Crown } from '../components/common/Crown'
import { Photo } from '../components/common/Photo'
import { Rich } from '../components/common/Rich'
import { Reveal } from '../components/animations/Reveal'
import { destinations } from '../data/destinations'
import { useLang } from '../i18n'

const spans = ['lg:col-span-12']

export function Destinations({ withHeading = true }: { withHeading?: boolean }) {
  const { t } = useLang()
  return (
    <section id="explore" className="bg-wine py-24 text-ivory lg:py-32">
      <div className="mx-auto max-w-[1500px] px-[var(--gutter)]">
        {withHeading && <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7"><h2 className="display h-section"><Rich text={t('explore.h')} /></h2></Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9"><p className="lede text-ivory/80">{t('explore.p')}</p></Reveal>
        </div>}
        <ul className="h-scroll -mx-[var(--gutter)] px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0" style={{ scrollPaddingLeft: 'var(--gutter)' }}>
          {destinations.map((d, i) => (
            <li key={d.id} className={`${spans[i]} w-full lg:w-auto`}>
              <a href={d.mapsUrl} target="_blank" rel="noopener noreferrer"
                className={`group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden bg-maroon p-7 sm:p-9 lg:min-h-[32rem]`}>
                {d.img ? (
                  <div className="absolute inset-0 transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"><Photo img={d.img} sizes="(min-width:1024px) 45vw, 82vw" /></div>
                ) : (
                  <Crown weight={1} className="pointer-events-none absolute -right-10 -top-6 h-72 w-80 text-gold opacity-[.18]" />
                )}
                {d.img && <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(33,9,9,.1)_0%,rgba(33,9,9,.35)_40%,rgba(33,9,9,.94)_100%)]" />}
                <div className="relative max-w-xl">
                  <span className="mb-5 block h-px w-12 bg-gold" aria-hidden />
                  <h3 className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)]">{t(d.nameKey as never)}</h3>
                  <p className="mt-3 text-[.95rem] leading-relaxed text-ivory/85">{t(d.descKey as never)}</p>
                  <span className="ulink mt-5 inline-flex items-center gap-2 text-[.74rem] font-bold uppercase tracking-[.18em] text-gold-light">
                    {t('explore.map')}<ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

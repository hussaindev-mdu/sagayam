import { Reveal } from '../components/animations/Reveal'
import { hotel } from '../data/hotel'
import { useLang } from '../i18n'

// Hidden until genuine, client-approved reviews are added to data/hotel.ts → reviews.
export function Testimonials() {
  const { t } = useLang()
  if (hotel.reviews.length === 0) return null
  return (
    <section className="on-light light-focus bg-cream py-24" aria-label={t('review.h')}>
      <div className="mx-auto max-w-4xl px-[var(--gutter)] text-center">
        <h2 className="display h-sub text-burgundy">{t('review.h')}</h2>
        <ul className="mt-12 space-y-12">
          {hotel.reviews.map((r) => (
            <li key={r.name}><Reveal><blockquote className="display text-[clamp(1.5rem,1.2rem+1.2vw,2.2rem)] italic text-burgundy">“{r.text}”</blockquote>
              <p className="tracked mt-4 text-maroon">{r.name}{r.source ? ` · ${r.source}` : ''}</p></Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

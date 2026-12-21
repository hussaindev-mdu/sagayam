import { useMemo, useState } from 'react'
import { Photo } from '../common/Photo'
import { Reveal } from '../animations/Reveal'
import { Lightbox } from './Lightbox'
import { gallery, type GalleryCategory, type GalleryItem } from '../../data/gallery'
import { useLang, type Key } from '../../i18n'

type Filter = 'all' | GalleryCategory
const span: Record<GalleryItem['layout'], string> = {
  wide: 'col-span-2 row-span-1 md:row-span-2',
  tall: 'col-span-1 row-span-2',
  std: 'col-span-1 row-span-1',
}
const filterKey: Record<Filter, Key> = { all: 'gal.all', rooms: 'gal.rooms', cottages: 'gal.cottages', vailankanni: 'gal.vail' }

export function GalleryGrid({ items = gallery, filters = true }: { items?: GalleryItem[]; filters?: boolean }) {
  const { t } = useLang()
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number | null>(null)
  // Only offer a filter when it has at least two photographs.
  const available = useMemo(() => (['all', 'rooms', 'cottages', 'vailankanni'] as Filter[]).filter((f) => f === 'all' || items.filter((i) => i.cat === f).length >= 2), [items])
  const shown = filter === 'all' ? items : items.filter((i) => i.cat === filter)

  return (
    <div>
      {filters && (
        <div role="group" aria-label={t('gal.filter')} className="mb-10 flex flex-wrap gap-x-8 gap-y-2 border-b border-gold/40">
          {available.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={`-mb-px border-b-2 py-3 text-[.76rem] font-bold uppercase tracking-[.18em] transition-colors ${filter === f ? 'border-maroon text-burgundy' : 'border-transparent text-muted hover:text-burgundy'}`}>
              {t(filterKey[f])}
            </button>
          ))}
        </div>
      )}
      <ul className={`grid grid-flow-dense grid-cols-2 gap-2.5 md:gap-4 ${filter === 'all' ? 'auto-rows-[9.5rem] sm:auto-rows-[13rem] md:grid-cols-4 md:auto-rows-[15rem]' : 'auto-rows-[11rem] sm:auto-rows-[14rem] md:grid-cols-3 md:auto-rows-[18rem]'}`} key={filter}>
        {shown.map((g, i) => (
          <li key={g.id} className={filter === 'all' ? span[g.layout] : 'col-span-1 row-span-1'}>
            <Reveal clip delay={(i % 4) * 0.08} className="group relative h-full overflow-hidden bg-cream">
              <button type="button" onClick={() => setOpen(i)} aria-label={t('gal.open', { n: i + 1 })} className="absolute inset-0 z-10 cursor-zoom-in" />
              <Photo img={g.img} sizes="(min-width:768px) 30vw, 50vw" className="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
              <span className="pointer-events-none absolute inset-0 bg-wine/0 transition-colors duration-500 group-hover:bg-wine/15" />
            </Reveal>
          </li>
        ))}
      </ul>
      <Lightbox items={shown.map((s) => s.img)} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  )
}

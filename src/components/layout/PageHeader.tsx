import type { ReactNode } from 'react'
import { Crown } from '../common/Crown'
import { Rich } from '../common/Rich'
import { Photo } from '../common/Photo'
import type { Img } from '../../data/images'

// Dark opening band for inner pages so the transparent header always sits on burgundy or imagery.
export function PageHeader({ title, lead, img, children }: { title: string; lead?: string; img?: Img; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-burgundy text-ivory">
      {img && <div className="absolute inset-0"><Photo img={img} priority sizes="100vw" /><div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(33,9,9,.7),rgba(33,9,9,.82))]" /></div>}
      <Crown weight={1} className="pointer-events-none absolute -right-16 bottom-0 h-96 w-[28rem] text-gold opacity-[.14]" />
      <div className="relative mx-auto max-w-[1500px] px-[var(--gutter)] pb-16 pt-40 lg:pb-24 lg:pt-52">
        <div className="mb-7 h-px w-20 bg-gold" />
        <h1 className="display h-hero max-w-4xl"><Rich text={title} /></h1>
        {lead && <p className="lede mt-6 text-ivory/85">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

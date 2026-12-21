import { useMemo } from 'react'
import { useLang } from '../../i18n'
import { useBooking } from '../../hooks/useBooking'
import { Stepper } from './Stepper'
import { addDaysISO, nightsBetween, todayISO } from '../../utils/dates'
import type { Stay } from '../../utils/whatsapp'

// Lives under the hero on mobile and overlaps the hero's bottom edge on desktop.
// It only collects dates and guests; the enquiry modal does the final validation and WhatsApp hand-off.
export function BookingBar() {
  const { t } = useLang()
  const { draft, update, openEnquiry } = useBooking()
  const today = useMemo(todayISO, [])
  const nights = nightsBetween(draft.checkIn, draft.checkOut)
  const minOut = draft.checkIn && draft.checkIn >= today ? addDaysISO(draft.checkIn, 1) : addDaysISO(today, 1)
  const pastIn = !!draft.checkIn && draft.checkIn < today
  const badOut = !!draft.checkIn && !!draft.checkOut && draft.checkOut <= draft.checkIn
  const msg = pastIn ? t('book.err.past') : badOut ? t('book.err.out') : ''
  const cell = 'field px-4 py-3 xl:px-5'
  const inp = 'w-full bg-transparent font-display text-[1.35rem] leading-tight text-burgundy outline-none focus-visible:underline decoration-gold underline-offset-4'

  return (
    <form role="search" aria-label={t('book.panel')} onSubmit={(e) => { e.preventDefault(); openEnquiry() }}
      className="on-light light-focus relative mx-auto w-full max-w-[1240px] border border-gold/50 bg-ivory shadow-[0_24px_60px_-24px_rgba(33,9,9,.55)]">
      <div className="grid grid-cols-2 xl:grid-cols-[1.1fr_1.1fr_.85fr_.85fr_1.1fr_auto] xl:divide-x xl:divide-gold/30">
        <div className={`${cell} border-b border-r border-gold/30 xl:border-0`}>
          <label htmlFor="bar-in">{t('book.checkin')}</label>
          <input id="bar-in" type="date" min={today} value={draft.checkIn} className={inp}
            onChange={(e) => { const v = e.target.value; update({ checkIn: v, checkOut: draft.checkOut && draft.checkOut <= v ? '' : draft.checkOut }) }} aria-invalid={pastIn || undefined} />
        </div>
        <div className={`${cell} border-b border-gold/30 xl:border-0`}>
          <label htmlFor="bar-out">{t('book.checkout')}{nights > 0 && <span className="ml-1.5 normal-case tracking-normal text-maroon">· {t(nights === 1 ? 'book.night' : 'book.nights', { n: nights })}</span>}</label>
          <input id="bar-out" type="date" min={minOut} value={draft.checkOut} className={inp} onChange={(e) => update({ checkOut: e.target.value })} aria-invalid={badOut || undefined} />
        </div>
        <div className={`${cell} border-b border-r border-gold/30 xl:border-0`}>
          <Stepper id="bar-ad" tone="bar" label={t('book.adults')} value={draft.adults} min={1} max={20} onChange={(n) => update({ adults: n })} />
        </div>
        <div className={`${cell} border-b border-gold/30 xl:border-0`}>
          <Stepper id="bar-ch" tone="bar" label={t('book.children')} value={draft.children} min={0} max={20} onChange={(n) => update({ children: n })} />
        </div>
        <div className={`${cell} col-span-2 border-b border-gold/30 xl:col-span-1 xl:border-0`}>
          <label htmlFor="bar-stay">{t('book.stay')}</label>
          <select id="bar-stay" value={draft.stay} onChange={(e) => update({ stay: e.target.value as Stay })} className={`${inp} cursor-pointer`}>
            <option value="luxury">{t('book.luxury')}</option>
            <option value="cottage">{t('book.cottage')}</option>
            <option value="help">{t('book.help')}</option>
          </select>
        </div>
        <button type="submit" className="btn btn-wine col-span-2 !min-h-[3.6rem] xl:col-span-1 xl:!min-h-full xl:px-9">{t('book.enquire')}</button>
      </div>
      {msg && <p role="alert" className="err border-t border-gold/30 px-5 py-2">{msg}</p>}
    </form>
  )
}

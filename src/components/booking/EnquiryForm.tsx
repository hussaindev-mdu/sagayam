import { useMemo, useState, type FormEvent } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { Stepper } from './Stepper'
import { hotel } from '../../data/hotel'
import { useLang } from '../../i18n'
import { useBooking } from '../../hooks/useBooking'
import { addDaysISO, nightsBetween, todayISO } from '../../utils/dates'
import { buildMessage, validate, whatsappLink, type Stay } from '../../utils/whatsapp'

// Shared by the enquiry modal and the room detail pages. State lives in the booking context so
// the bar, the modal and the pages always agree.
export function EnquiryForm({ idPrefix = 'enq', onSent }: { idPrefix?: string; onSent?: () => void }) {
  const { t } = useLang()
  const { draft, update } = useBooking()
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [tried, setTried] = useState(false)
  const today = useMemo(todayISO, [])
  const nights = nightsBetween(draft.checkIn, draft.checkOut)
  const minOut = draft.checkIn && draft.checkIn >= today ? addDaysISO(draft.checkIn, 1) : addDaysISO(today, 1)

  const revalidate = (next = draft) => tried && setErrors(validate(next, today))
  const set = (p: Partial<typeof draft>) => { update(p); revalidate({ ...draft, ...p }) }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    const errs = validate(draft, today)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`${idPrefix}-${first}`)?.focus()
      return
    }
    // WhatsApp opens only here, after the visitor has pressed the final button.
    window.open(whatsappLink(buildMessage(draft)), '_blank', 'noopener,noreferrer')
    onSent?.()
  }

  const fieldErr = (k: keyof typeof errors) => errors[k] && <p id={`${idPrefix}-${k}-e`} role="alert" className="err">{t(errors[k] as never)}</p>
  const aria = (k: keyof typeof errors) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${idPrefix}-${k}-e` : undefined })

  return (
    <form onSubmit={onSubmit} noValidate className="on-light light-focus space-y-5 text-charcoal">
      <div className="field">
        <label htmlFor={`${idPrefix}-name`}>{t('book.name')}</label>
        <input id={`${idPrefix}-name`} className="input" autoComplete="name" value={draft.name} onChange={(e) => set({ name: e.target.value })} {...aria('name')} />
        {fieldErr('name')}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={`${idPrefix}-checkIn`}>{t('book.checkin')}</label>
          <input id={`${idPrefix}-checkIn`} type="date" className="input" min={today} value={draft.checkIn}
            onChange={(e) => { const v = e.target.value; set({ checkIn: v, checkOut: draft.checkOut && draft.checkOut <= v ? '' : draft.checkOut }) }} {...aria('checkIn')} />
          {fieldErr('checkIn')}
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-checkOut`}>{t('book.checkout')}{nights > 0 && <span className="ml-2 normal-case tracking-normal text-maroon">· {t(nights === 1 ? 'book.night' : 'book.nights', { n: nights })}</span>}</label>
          <input id={`${idPrefix}-checkOut`} type="date" className="input" min={minOut} value={draft.checkOut} onChange={(e) => set({ checkOut: e.target.value })} {...aria('checkOut')} />
          {fieldErr('checkOut')}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5">
        <div>
          <Stepper id={`${idPrefix}-adults`} label={t('book.adults')} value={draft.adults} min={1} max={20} onChange={(n) => set({ adults: n })} />
          {fieldErr('adults')}
        </div>
        <Stepper id={`${idPrefix}-children`} label={t('book.children')} value={draft.children} min={0} max={20} onChange={(n) => set({ children: n })} />
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-stay`}>{t('book.stay')}</label>
        <select id={`${idPrefix}-stay`} className="input" value={draft.stay} onChange={(e) => set({ stay: e.target.value as Stay })}>
          <option value="luxury">{t('book.luxury')}</option>
          <option value="cottage">{t('book.cottage')}</option>
          <option value="help">{t('book.help')}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-requests`}>{t('book.requests')}</label>
        <textarea id={`${idPrefix}-requests`} className="input" placeholder={t('book.requestsPh')} value={draft.requests} onChange={(e) => set({ requests: e.target.value })} />
      </div>
      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        {hotel.whatsapp.enabled && (
          <button type="submit" className="btn btn-wine flex-1"><MessageCircle size={17} strokeWidth={1.5} />{t('book.whatsapp')}</button>
        )}
        <a href={`tel:${hotel.phones[0].tel}`} className="btn btn-ink flex-1"><Phone size={16} strokeWidth={1.5} />{t('book.call')}</a>
      </div>
      <p className="text-xs leading-relaxed text-muted">{t('book.note')}</p>
    </form>
  )
}

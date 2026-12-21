import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { EnquiryForm } from './EnquiryForm'
import { Crown } from '../common/Crown'
import { useBooking } from '../../hooks/useBooking'
import { useDialog } from '../../hooks/useDialog'
import { useLang } from '../../i18n'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function Panel() {
  const { t } = useLang()
  const { open, closeEnquiry } = useBooking()
  const ref = useDialog<HTMLDivElement>(open, closeEnquiry)
  const reduce = useReducedMotion()
  const ease = [0.16, 1, 0.3, 1] as const
  return (
    <motion.div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.3 }}>
      <div className="absolute inset-0 bg-wine/80" onClick={closeEnquiry} aria-hidden />
      <motion.div
        ref={ref} role="dialog" aria-modal="true" aria-labelledby="enq-title" tabIndex={-1}
        initial={reduce ? false : { y: 48, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: 32, opacity: 0 }} transition={{ duration: 0.55, ease }}
        className="relative max-h-[94svh] w-full overflow-y-auto bg-ivory shadow-[0_30px_80px_-20px_rgba(33,9,9,.6)] sm:max-w-[680px]"
        style={{ paddingBottom: 'var(--sab)' }}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gold/40 bg-burgundy px-6 py-5 text-ivory sm:px-9">
          <div className="flex items-center gap-4">
            <Crown className="h-8 w-11 shrink-0 text-gold-light" />
            <div>
              <h2 id="enq-title" className="display text-[1.9rem]">{t('book.title')}</h2>
            </div>
          </div>
          <button type="button" onClick={closeEnquiry} aria-label={t('book.close')} className="-mr-2 -mt-1 grid h-11 w-11 place-items-center text-gold-light transition-colors hover:text-ivory"><X size={22} strokeWidth={1.25} /></button>
        </div>
        <div className="px-6 py-7 sm:px-9">
          <p className="mb-6 text-sm leading-relaxed text-muted">{t('book.intro')}</p>
          <EnquiryForm idPrefix="modal" onSent={closeEnquiry} />
        </div>
      </motion.div>
    </motion.div>
  )
}

export function EnquiryModal() {
  const { open } = useBooking()
  return <AnimatePresence>{open && <Panel key="enquiry" />}</AnimatePresence>
}

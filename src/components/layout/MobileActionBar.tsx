import { MessageCircle, Phone } from 'lucide-react'
import { hotel } from '../../data/hotel'
import { useLang } from '../../i18n'
import { useBooking } from '../../hooks/useBooking'
import { whatsappPlain } from '../../utils/whatsapp'

// Fixed on small screens only. The page reserves matching bottom padding so nothing is covered.
export function MobileActionBar() {
  const { t } = useLang()
  const { openEnquiry, open } = useBooking()
  if (open) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-gold/50 bg-burgundy text-ivory md:hidden" style={{ paddingBottom: 'var(--sab)' }}>
      <a href={`tel:${hotel.phones[0].tel}`} className="flex h-14 items-center justify-center gap-2 border-r border-gold/30 text-[.72rem] font-bold uppercase tracking-[.16em]">
        <Phone size={17} strokeWidth={1.5} className="text-gold" />{t('bar.call')}
      </a>
      {hotel.whatsapp.enabled ? (
        <a href={whatsappPlain()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 bg-gold text-[.68rem] font-bold uppercase tracking-[.06em] text-burgundy">
          <MessageCircle size={17} strokeWidth={1.75} />{t('bar.wa')}
        </a>
      ) : (
        <button type="button" onClick={() => openEnquiry()} className="flex h-14 items-center justify-center gap-2 bg-gold text-[.72rem] font-bold uppercase tracking-[.16em] text-burgundy">{t('bar.enquire')}</button>
      )}
    </div>
  )
}

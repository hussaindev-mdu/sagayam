import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { emptyDraft, type Draft, type Stay } from '../utils/whatsapp'

type Ctx = {
  draft: Draft
  update: (p: Partial<Draft>) => void
  open: boolean
  openEnquiry: (stay?: Stay) => void
  closeEnquiry: () => void
}
const BookingCtx = createContext<Ctx | null>(null)

// One shared draft so selections made in the booking bar carry into the modal and room pages.
export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [open, setOpen] = useState(false)
  const update = useCallback((p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p })), [])
  const openEnquiry = useCallback((stay?: Stay) => { if (stay) setDraft((d) => ({ ...d, stay })); setOpen(true) }, [])
  const closeEnquiry = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ draft, update, open, openEnquiry, closeEnquiry }), [draft, update, open, openEnquiry, closeEnquiry])
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>
}
export function useBooking() {
  const c = useContext(BookingCtx)
  if (!c) throw new Error('useBooking outside BookingProvider')
  return c
}

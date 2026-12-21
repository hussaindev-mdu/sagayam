import { hotel } from '../data/hotel'
import { formatDate, nightsBetween } from './dates'

export type Stay = 'luxury' | 'cottage' | 'help'
export type Draft = { name: string; checkIn: string; checkOut: string; adults: number; children: number; stay: Stay; requests: string }

export const emptyDraft: Draft = { name: '', checkIn: '', checkOut: '', adults: 2, children: 0, stay: 'help', requests: '' }

const stayLabel: Record<Stay, string> = { luxury: 'Luxury Room', cottage: 'Cottage', help: 'Help me choose' }

// Messages are always English so hotel staff can read them whatever language the guest browses in.
export function buildMessage(d: Draft): string {
  const nights = nightsBetween(d.checkIn, d.checkOut)
  return [
    `Hello ${hotel.name},`, '',
    'I would like to enquire about accommodation.', '',
    `Name: ${d.name.trim() || '-'}`,
    `Check-in: ${d.checkIn ? formatDate(d.checkIn) : '-'}`,
    `Check-out: ${d.checkOut ? formatDate(d.checkOut) : '-'}`,
    `Number of Nights: ${nights > 0 ? nights : '-'}`,
    `Adults: ${d.adults}`,
    `Children: ${d.children}`,
    `Accommodation: ${stayLabel[d.stay]}`,
    `Special Requests: ${d.requests.trim() || 'None'}`, '',
    'Could you please confirm availability and pricing?', '',
    'Thank you.',
  ].join('\n')
}

export const whatsappLink = (text: string) => `https://wa.me/${hotel.whatsapp.number}?text=${encodeURIComponent(text)}`
export const whatsappPlain = (text = `Hello ${hotel.name}, I would like to enquire about accommodation.`) => whatsappLink(text)

export function validate(d: Draft, todayIso: string) {
  const e: Partial<Record<'name' | 'checkIn' | 'checkOut' | 'adults', string>> = {}
  if (!d.name.trim()) e.name = 'book.err.name'
  if (!d.checkIn || d.checkIn < todayIso) e.checkIn = 'book.err.in'
  if (!d.checkOut || d.checkOut <= d.checkIn) e.checkOut = 'book.err.out'
  if (d.adults < 1) e.adults = 'book.err.adults'
  return e
}

import { Link } from 'react-router-dom'
import { Crown } from './Crown'
import { hotel } from '../../data/hotel'

type Props = { tone?: 'light' | 'dark'; compact?: boolean; stacked?: boolean; className?: string; asLink?: boolean }

// light = for dark backgrounds (ivory + gold). dark = burgundy + gold for light backgrounds.
export function Logo({ tone = 'light', compact, stacked, className = '', asLink = true }: Props) {
  const text = tone === 'light' ? 'text-ivory' : 'text-burgundy'
  const crown = tone === 'light' ? 'text-gold-light' : 'text-gold'
  const sub = tone === 'light' ? 'text-gold-light' : 'text-maroon'
  const inner = (
    <span className={`inline-flex ${stacked ? 'flex-col items-center text-center' : 'items-center'} gap-2.5 sm:gap-3 ${className}`}>
      <Crown className={`${crown} ${compact ? 'h-7 w-9' : 'h-7 w-9 sm:h-9 sm:w-12'} shrink-0 transition-all duration-500`} />
      <span className={`flex flex-col ${stacked ? 'items-center' : ''} leading-none ${text}`}>
        <span className="tracked !text-[.58rem] !tracking-[.42em] opacity-80">Hotel</span>
        <span className={`display ${compact ? 'text-[1.35rem]' : 'text-[1.2rem] min-[400px]:text-[1.4rem] sm:text-[1.75rem]'} mt-1 whitespace-nowrap transition-all duration-500`}>Sagayam Inn</span>
        <span className={`tracked !text-[.52rem] !tracking-[.5em] mt-1.5 ${sub}`}>{hotel.tagline}</span>
      </span>
    </span>
  )
  return asLink ? <Link to="/" aria-label={`${hotel.name}, home`}>{inner}</Link> : inner
}

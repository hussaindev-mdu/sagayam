type Props = { className?: string; stroke?: string; jewel?: string; title?: string; weight?: number }

// Line-art crown inspired by the visiting-card emblem. Temporary vector: swap for the official logo asset when supplied.
export function Crown({ className, stroke = 'currentColor', jewel, title, weight = 1.5 }: Props) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g stroke={stroke} strokeWidth={weight} strokeLinejoin="round" strokeLinecap="round">
        <path vectorEffect="non-scaling-stroke" d="M9 36 5 15l14 10L32 7l13 18 14-10-4 21Z" />
        <path vectorEffect="non-scaling-stroke" d="M9 41h46M11 45h42" />
        <path vectorEffect="non-scaling-stroke" d="M20 36 32 22l12 14" strokeWidth={weight * 0.65} opacity=".7" />
      </g>
      <g fill={jewel ?? stroke}>
        <circle cx="5" cy="12.5" r="2.2" /><circle cx="32" cy="4.5" r="2.4" /><circle cx="59" cy="12.5" r="2.2" />
        <path d="m32 27 2.4 3.2L32 33.4 29.6 30.2Z" />
      </g>
    </svg>
  )
}

import type { Img } from '../../data/images'

type Props = { img: Img; sizes?: string; priority?: boolean; className?: string; alt?: string; style?: React.CSSProperties }

export function Photo({ img, sizes = '100vw', priority, className = '', alt, style }: Props) {
  return (
    <img
      src={img.src}
      srcSet={img.sm !== img.src ? `${img.sm} 800w, ${img.src} ${img.w}w` : undefined}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt ?? img.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      className={`photo h-full w-full object-cover ${className}`}
      style={{ objectPosition: img.position, ...style }}
    />
  )
}

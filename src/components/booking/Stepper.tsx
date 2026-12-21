import { Minus, Plus } from 'lucide-react'
import { useLang } from '../../i18n'

type Props = { label: string; value: number; min: number; max: number; onChange: (n: number) => void; id: string; tone?: 'plain' | 'bar' }

export function Stepper({ label, value, min, max, onChange, id, tone = 'plain' }: Props) {
  const { t } = useLang()
  const btn = 'grid h-9 w-9 place-items-center border border-[#d9cfbf] bg-white text-burgundy transition-colors hover:border-maroon hover:bg-cream disabled:cursor-not-allowed disabled:opacity-35'
  return (
    <div role="group" aria-labelledby={`${id}-l`} className="field">
      <span id={`${id}-l`} className="lbl">{label}</span>
      <div className={`flex items-center ${tone === 'bar' ? 'gap-3' : 'gap-4'}`}>
        <button type="button" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={t('book.less', { label })}><Minus size={15} strokeWidth={1.5} /></button>
        <output aria-live="polite" className="min-w-6 text-center font-display text-2xl text-burgundy">{value}</output>
        <button type="button" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={t('book.more', { label })}><Plus size={15} strokeWidth={1.5} /></button>
      </div>
    </div>
  )
}

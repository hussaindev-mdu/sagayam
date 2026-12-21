import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { en, type Key } from './en'

type Ctx = { t: (k: Key, vars?: Record<string, string | number>) => string }
const LangCtx = createContext<Ctx | null>(null)

// English only. Strings live in en.ts so a second language can be re-added later if needed.
export function LangProvider({ children }: { children: ReactNode }) {
  const t = useCallback<Ctx['t']>((k, vars) => {
    let s: string = en[k] ?? k
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replaceAll(`{${a}}`, String(b))
    return s
  }, [])
  const value = useMemo(() => ({ t }), [t])
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export function useLang() {
  const c = useContext(LangCtx)
  if (!c) throw new Error('useLang outside LangProvider')
  return c
}
export type { Key }

'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

type BagContextValue = {
  count: number
  addedIds: Set<string>
  add: (id: string) => void
}

const BagContext = createContext<BagContextValue | null>(null)

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([])

  const add = useCallback((id: string) => setItems((prev) => [...prev, id]), [])

  const value = useMemo(
    () => ({ count: items.length, addedIds: new Set(items), add }),
    [items, add],
  )

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used within BagProvider')
  return ctx
}

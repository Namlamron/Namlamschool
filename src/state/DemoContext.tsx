import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { demoReducer, initialDemoState, type DemoAction } from '../domain/demo'
import type { DemoState } from '../types'

const STORAGE_KEY = 'nam-network-school-demo-v1'

function loadState(): DemoState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? { ...structuredClone(initialDemoState), ...JSON.parse(stored) as DemoState } : structuredClone(initialDemoState)
  } catch {
    return structuredClone(initialDemoState)
  }
}

const DemoContext = createContext<{ state: DemoState; dispatch: React.Dispatch<DemoAction> } | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(demoReducer, undefined, loadState)
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), [state])
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const context = useContext(DemoContext)
  if (!context) throw new Error('useDemo must be used inside DemoProvider')
  return context
}

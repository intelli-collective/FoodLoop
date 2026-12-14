import { createContext, useContext } from 'react'

/** What the app shell offers every role screen. Never batch state. */
export type Shell = Readonly<{
  mode: 'guided' | 'free'
  /** The night is over, so the only useful step is a new one. */
  finished: boolean
  onNewNight: () => void
  onExit: () => void
}>

export const ShellContext = createContext<Shell | null>(null)
export const useShell = () => useContext(ShellContext)

import type { ReactNode } from 'react'
import type { RoleProps } from '../../domain/batch'
import s from './volunteer.module.css'

export type VolunteerProps = RoleProps & { go: (view?: string) => void }

export function Ring({ value, max, size, color = 'var(--signal)', track = '#edebe5', label, children }: {
  value: number; max: number; size: number; color?: string; track?: string; label: string; children: ReactNode
}) {
  return (
    <span className={s.ring} style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }} role="img" aria-label={label}>
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" fill="none" stroke={track} strokeWidth="4" />
        <circle cx="22" cy="22" r="19" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" pathLength="100"
          strokeDasharray={`${(value / max) * 100} 100`} transform="rotate(-90 22 22)" />
      </svg>
      <span>{children}</span>
    </span>
  )
}

export const load = (b: RoleProps['batch']) => b.approved ?? b.counted

import type { ReactNode } from 'react'
import type { KelasStatus } from '../types'

type Nada = KelasStatus | 'belum' | 'neutral'

interface BadgeProps {
  tone?: Nada
  children: ReactNode
}

// Komponen reusable: label kecil
export default function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

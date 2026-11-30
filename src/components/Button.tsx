import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Varian = 'primary' | 'ghost' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Varian
  children: ReactNode
}

// Komponen reusable: tombol dengan varian
export default function Button({ children, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  )
}

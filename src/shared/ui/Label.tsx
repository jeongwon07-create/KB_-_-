import type { LabelHTMLAttributes, ReactNode } from 'react'

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  children: ReactNode
}

/** 공통 폼 레이블 */
export function Label({ children, className = '', ...props }: LabelProps) {
  return (
    <label
      className={`mb-1.5 block text-sm font-medium text-kb-dark ${className}`}
      {...props}
    >
      {children}
    </label>
  )
}

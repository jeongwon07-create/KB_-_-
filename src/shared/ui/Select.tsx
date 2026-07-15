import type { SelectHTMLAttributes } from 'react'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>

/** 공통 셀렉트 박스 */
export function Select({ className = '', children, ...props }: SelectProps) {
  return (
    <select
      className={`w-full rounded-lg border border-kb-border bg-kb-input px-3 py-2.5 text-sm text-kb-dark focus:border-kb-yellow focus:outline-none focus:ring-2 focus:ring-kb-yellow/40 ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}

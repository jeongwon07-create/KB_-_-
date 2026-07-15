import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement>

/** 공통 텍스트/숫자 입력 필드 */
export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-lg border border-kb-border bg-kb-input px-3 py-2.5 text-sm text-kb-dark placeholder:text-kb-muted focus:border-kb-yellow focus:outline-none focus:ring-2 focus:ring-kb-yellow/40 disabled:bg-kb-bg ${className}`}
      {...props}
    />
  )
}

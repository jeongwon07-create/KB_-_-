import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

const variantClass: Record<ButtonVariant, string> = {
  primary:
    'bg-kb-yellow text-kb-header hover:bg-kb-yellow-dark focus-visible:ring-kb-yellow',
  secondary:
    'bg-kb-input text-kb-dark border border-kb-border hover:bg-kb-bg focus-visible:ring-kb-border',
  danger:
    'bg-kb-danger text-white hover:opacity-90 focus-visible:ring-kb-danger',
}

/** 공통 버튼 */
export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-kb-bg disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

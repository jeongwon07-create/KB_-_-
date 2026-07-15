import type { ReactNode } from 'react'

type PanelProps = {
  title?: string
  description?: string
  children: ReactNode
  /** 헤더 오른쪽 액션 영역 */
  actions?: ReactNode
  /** 기본 헤더 대신 커스텀 헤더 (탭 등) */
  header?: ReactNode
}

/** 섹션 패널 컨테이너 */
export function Panel({
  title,
  description,
  children,
  actions,
  header,
}: PanelProps) {
  return (
    <section className="rounded-2xl border border-kb-border bg-kb-surface p-4 shadow-sm sm:p-6">
      {header ? (
        <div className="mb-5 border-b border-kb-border pb-4">{header}</div>
      ) : title ? (
        <header className="mb-5 flex flex-col gap-3 border-b border-kb-border pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-kb-dark">{title}</h2>
            {description ? (
              <p className="mt-1 text-sm text-kb-muted">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  )
}

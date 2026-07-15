import { ThemeToggle } from '@/features/toggle-theme'
import { DashboardPage } from '@/pages/dashboard'

/** 앱 루트 — 대시보드 페이지 조립 */
export function App() {
  return (
    <div className="min-h-screen bg-kb-bg text-kb-dark">
      <header className="border-b border-kb-border bg-kb-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-kb-yellow text-sm font-black text-kb-header">
              KB
            </span>
            <span className="truncate text-sm font-semibold text-white">
              KB 외환 창구 도우미
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <DashboardPage />
    </div>
  )
}

export default App

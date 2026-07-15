import { ExchangePanel } from '@/widgets/exchange-panel'
import { TransactionHistoryPanel } from '@/widgets/transaction-history-panel'

/** 외환 창구 도우미 대시보드 */
export function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <header className="mb-6 sm:mb-8">
        <p className="text-sm font-semibold tracking-wide text-kb-yellow-dark">
          KB 외환
        </p>
        <h1 className="mt-1 text-2xl font-bold text-kb-dark sm:text-3xl">
          외환 창구 도우미
        </h1>
        <p className="mt-2 text-sm text-kb-muted sm:text-base">
          환전 계산, 해외송금 비용, 거래 기록을 한곳에서 빠르게 처리하세요.
        </p>
      </header>

      {/* 데스크탑: 나란히, 모바일: 위아래 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        <ExchangePanel />
        <TransactionHistoryPanel />
      </div>
    </div>
  )
}

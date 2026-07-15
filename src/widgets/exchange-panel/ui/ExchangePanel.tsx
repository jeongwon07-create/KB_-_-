import { useState } from 'react'
import { CalculateExchangeForm } from '@/features/calculate-exchange'
import { CalculateRemittanceForm } from '@/features/calculate-remittance'
import { Panel } from '@/shared/ui'

type CalculatorTab = 'exchange' | 'remittance'

/** 환전 / 해외송금 계산기 위젯 (탭) */
export function ExchangePanel() {
  const [tab, setTab] = useState<CalculatorTab>('exchange')

  return (
    <Panel
      header={
        <div className="space-y-3">
          <div>
            <h2 className="text-lg font-bold text-kb-dark">외환 계산기</h2>
            <p className="mt-1 text-sm text-kb-muted">
              환전 계산과 해외송금 비용을 탭으로 전환해 계산합니다.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="계산기 종류"
            className="flex flex-col gap-2 sm:flex-row"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'exchange'}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                tab === 'exchange'
                  ? 'bg-kb-yellow text-kb-header'
                  : 'bg-kb-bg text-kb-muted hover:text-kb-dark'
              }`}
              onClick={() => setTab('exchange')}
            >
              환전 계산기
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'remittance'}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                tab === 'remittance'
                  ? 'bg-kb-yellow text-kb-header'
                  : 'bg-kb-bg text-kb-muted hover:text-kb-dark'
              }`}
              onClick={() => setTab('remittance')}
            >
              해외송금 비용 계산기
            </button>
          </div>
        </div>
      }
    >
      {tab === 'exchange' ? (
        <CalculateExchangeForm />
      ) : (
        <CalculateRemittanceForm />
      )}
    </Panel>
  )
}

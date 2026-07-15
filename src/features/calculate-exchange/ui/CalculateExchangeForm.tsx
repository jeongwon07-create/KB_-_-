import { useMemo, useState, type FormEvent } from 'react'
import type { TradeType } from '@/entities/currency'
import { CURRENCY_OPTIONS, type CurrencyCode } from '@/shared/config'
import { Button, Input, Label, Select } from '@/shared/ui'
import { formatKRW, formatRate } from '@/shared/lib'
import { calculateExchange } from '../model/calculateExchange'

/** 환전 계산기 폼 */
export function CalculateExchangeForm() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [baseRate, setBaseRate] = useState('')
  const [tradeType, setTradeType] = useState<TradeType>('buy')
  const [discountPercent, setDiscountPercent] = useState('0')
  const [foreignAmount, setForeignAmount] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{
    appliedRate: number
    krwAmount: number
  } | null>(null)

  const unitHint = useMemo(() => {
    return currency === 'JPY'
      ? 'JPY는 100엔당 고시환율을 입력하세요.'
      : '해당 통화 1단위 기준 환율을 입력하세요.'
  }, [currency])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const parsedBaseRate = Number(baseRate)
    const parsedDiscount = Number(discountPercent)
    const parsedAmount = Number(foreignAmount)

    if (!baseRate.trim() || !foreignAmount.trim()) {
      setError('매매기준율과 외화 금액을 모두 입력해 주세요.')
      setResult(null)
      return
    }

    if (
      !Number.isFinite(parsedBaseRate) ||
      parsedBaseRate <= 0 ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0
    ) {
      setError('매매기준율과 금액은 0보다 큰 숫자여야 합니다.')
      setResult(null)
      return
    }

    if (
      !Number.isFinite(parsedDiscount) ||
      parsedDiscount < 0 ||
      parsedDiscount > 100
    ) {
      setError('우대율은 0~100 사이의 숫자여야 합니다.')
      setResult(null)
      return
    }

    setError(null)
    setResult(
      calculateExchange({
        currency,
        baseRate: parsedBaseRate,
        tradeType,
        discountPercent: parsedDiscount,
        foreignAmount: parsedAmount,
      }),
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="currency">통화</Label>
          <Select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          >
            {CURRENCY_OPTIONS.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </Select>
          <p className="mt-1 text-xs text-kb-muted">{unitHint}</p>
        </div>

        <div>
          <Label htmlFor="tradeType">거래 구분</Label>
          <Select
            id="tradeType"
            value={tradeType}
            onChange={(e) => setTradeType(e.target.value as TradeType)}
          >
            <option value="buy">현찰 살 때</option>
            <option value="sell">현찰 팔 때</option>
          </Select>
        </div>

        <div>
          <Label htmlFor="baseRate">매매기준율</Label>
          <Input
            id="baseRate"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="예: 1300"
            value={baseRate}
            onChange={(e) => setBaseRate(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="discount">우대율 (%)</Label>
          <Input
            id="discount"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="any"
            placeholder="0 ~ 100"
            value={discountPercent}
            onChange={(e) => setDiscountPercent(e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="amount">외화 금액</Label>
          <Input
            id="amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="예: 500"
            value={foreignAmount}
            onChange={(e) => setForeignAmount(e.target.value)}
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-lg bg-kb-danger-bg px-3 py-2 text-sm text-kb-danger">
          {error}
        </p>
      ) : null}

      <Button type="submit" className="w-full sm:w-auto">
        환전 계산하기
      </Button>

      {result ? (
        <div className="grid gap-3 rounded-xl bg-kb-bg p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-kb-muted">적용환율</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-kb-dark">
              {formatRate(result.appliedRate)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-kb-muted">원화 금액</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-kb-dark">
              {formatKRW(result.krwAmount)}
            </p>
          </div>
        </div>
      ) : null}
    </form>
  )
}

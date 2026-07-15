import { useState, type FormEvent } from 'react'
import { CURRENCY_OPTIONS, type CurrencyCode } from '@/shared/config'
import { formatKRW, formatRate } from '@/shared/lib'
import { Button, Input, Label, Select } from '@/shared/ui'
import { calculateRemittance } from '../model/calculateRemittance'

/** 해외송금 비용 계산기 폼 */
export function CalculateRemittanceForm() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [baseRate, setBaseRate] = useState('')
  const [discountPercent, setDiscountPercent] = useState('0')
  const [foreignAmount, setForeignAmount] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{
    appliedRate: number
    principalKrw: number
    remittanceFee: number
    cableFee: number
    totalKrw: number
  } | null>(null)

  const unitHint =
    '전신환 스프레드 1.0% 적용. 원화환산 송금원금 = 송금금액 × 적용환율.'

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const parsedBaseRate = Number(baseRate)
    const parsedDiscount = Number(discountPercent)
    const parsedAmount = Number(foreignAmount)

    if (!baseRate.trim() || !foreignAmount.trim()) {
      setError('매매기준율과 송금금액을 모두 입력해 주세요.')
      setResult(null)
      return
    }

    if (
      !Number.isFinite(parsedBaseRate) ||
      parsedBaseRate <= 0 ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0
    ) {
      setError('매매기준율과 송금금액은 0보다 큰 숫자여야 합니다.')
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
      calculateRemittance({
        currency,
        baseRate: parsedBaseRate,
        discountPercent: parsedDiscount,
        foreignAmount: parsedAmount,
      }),
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="remit-currency">통화</Label>
          <Select
            id="remit-currency"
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
          <Label htmlFor="remit-baseRate">매매기준율</Label>
          <Input
            id="remit-baseRate"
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
          <Label htmlFor="remit-discount">우대율 (%)</Label>
          <Input
            id="remit-discount"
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

        <div>
          <Label htmlFor="remit-amount">송금금액 (외화)</Label>
          <Input
            id="remit-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="예: 1000"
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
        송금 비용 계산하기
      </Button>

      {result ? (
        <div className="space-y-3 rounded-xl bg-kb-bg p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-kb-muted">
                전신환매도 적용환율
              </p>
              <p className="mt-1 text-lg font-bold tabular-nums text-kb-dark">
                {formatRate(result.appliedRate)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-kb-muted">
                원화환산 송금원금
              </p>
              <p className="mt-1 text-lg font-bold tabular-nums text-kb-dark">
                {formatKRW(result.principalKrw)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-kb-muted">송금수수료</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-kb-dark">
                {formatKRW(result.remittanceFee)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-kb-muted">전신료</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-kb-dark">
                {formatKRW(result.cableFee)}
              </p>
            </div>
          </div>
          <div className="border-t border-kb-border pt-3">
            <p className="text-xs font-medium text-kb-muted">총 출금액</p>
            <p className="mt-1 text-xl font-bold tabular-nums text-kb-dark">
              {formatKRW(result.totalKrw)}
            </p>
          </div>
        </div>
      ) : null}
    </form>
  )
}

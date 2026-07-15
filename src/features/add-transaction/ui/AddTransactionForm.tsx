import { useState, type FormEvent } from 'react'
import type { NewTransactionInput } from '@/entities/transaction'
import { CURRENCY_OPTIONS, type CurrencyCode } from '@/shared/config'
import { Button, Input, Label, Select } from '@/shared/ui'

type AddTransactionFormProps = {
  onAdd: (input: NewTransactionInput) => void
}

/** 거래 기록 추가 폼 */
export function AddTransactionForm({ onAdd }: AddTransactionFormProps) {
  const [customerName, setCustomerName] = useState('')
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [amount, setAmount] = useState('')
  const [memo, setMemo] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const trimmedName = customerName.trim()
    const parsedAmount = Number(amount)

    if (!trimmedName) {
      setError('고객명을 입력해 주세요.')
      return
    }

    if (!amount.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('외화 금액은 0보다 큰 숫자여야 합니다.')
      return
    }

    setError(null)
    onAdd({
      customerName: trimmedName,
      currency,
      amount: parsedAmount,
      memo: memo.trim(),
    })

    setCustomerName('')
    setAmount('')
    setMemo('')
    setCurrency('USD')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="customerName">고객명</Label>
          <Input
            id="customerName"
            placeholder="고객 이름"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="txCurrency">통화</Label>
          <Select
            id="txCurrency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          >
            {CURRENCY_OPTIONS.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="txAmount">외화 금액</Label>
          <Input
            id="txAmount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="예: 500"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="memo">메모</Label>
          <Input
            id="memo"
            placeholder="선택 입력"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-lg bg-kb-danger-bg px-3 py-2 text-sm text-kb-danger">
          {error}
        </p>
      ) : null}

      <Button type="submit">거래 기록 추가</Button>
    </form>
  )
}

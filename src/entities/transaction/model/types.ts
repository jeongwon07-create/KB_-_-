import type { CurrencyCode } from '@/shared/config'

/** 거래 기록 */
export type Transaction = {
  id: string
  customerName: string
  currency: CurrencyCode
  amount: number
  memo: string
  createdAt: string
}

/** 거래 추가 시 입력값 */
export type NewTransactionInput = {
  customerName: string
  currency: CurrencyCode
  amount: number
  memo: string
}

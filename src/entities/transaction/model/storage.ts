import { FX_TRANSACTIONS_STORAGE_KEY } from '@/shared/config'
import type { NewTransactionInput, Transaction } from './types'

/** localStorage 에서 거래 목록을 읽는다. */
export function loadTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(FX_TRANSACTIONS_STORAGE_KEY)
    if (!raw) {
      return []
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }
    return parsed as Transaction[]
  } catch {
    return []
  }
}

/** 거래 목록을 localStorage 에 저장한다. */
export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(
    FX_TRANSACTIONS_STORAGE_KEY,
    JSON.stringify(transactions),
  )
}

/** 새 거래 기록을 생성한다. */
export function createTransaction(
  input: NewTransactionInput,
): Transaction {
  return {
    id: crypto.randomUUID(),
    customerName: input.customerName.trim(),
    currency: input.currency,
    amount: input.amount,
    memo: input.memo.trim(),
    createdAt: new Date().toISOString(),
  }
}

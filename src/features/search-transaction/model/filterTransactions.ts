import type { Transaction } from '@/entities/transaction'

/**
 * 고객명·통화·메모에 키워드가 포함된 거래만 필터링한다.
 */
export function filterTransactions(
  transactions: Transaction[],
  query: string,
): Transaction[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword) {
    return transactions
  }

  return transactions.filter((tx) => {
    const haystack = [
      tx.customerName,
      tx.currency,
      tx.memo,
      String(tx.amount),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(keyword)
  })
}

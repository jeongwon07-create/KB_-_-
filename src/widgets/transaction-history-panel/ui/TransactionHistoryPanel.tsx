import { useEffect, useMemo, useState } from 'react'
import {
  createTransaction,
  loadTransactions,
  saveTransactions,
  type NewTransactionInput,
  type Transaction,
} from '@/entities/transaction'
import { AddTransactionForm } from '@/features/add-transaction'
import { ExportTransactionsButton } from '@/features/export-transactions'
import {
  SearchTransaction,
  filterTransactions,
} from '@/features/search-transaction'
import { Button, Panel } from '@/shared/ui'

/** 거래 기록 관리 위젯 */
export function TransactionHistoryPanel() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [query, setQuery] = useState('')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setTransactions(loadTransactions())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) {
      return
    }
    saveTransactions(transactions)
  }, [transactions, hydrated])

  const filtered = useMemo(
    () => filterTransactions(transactions, query),
    [transactions, query],
  )

  function handleAdd(input: NewTransactionInput) {
    setTransactions((prev) => [createTransaction(input), ...prev])
  }

  function handleDelete(id: string) {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id))
  }

  return (
    <Panel
      title="거래 기록"
      description="고객 환전 거래를 저장하고 검색할 수 있습니다. 브라우저를 닫아도 기록이 유지됩니다."
    >
      <div className="space-y-6">
        <AddTransactionForm onAdd={handleAdd} />

        <SearchTransaction value={query} onChange={setQuery} />

        {filtered.length === 0 ? (
          <p className="rounded-xl bg-kb-bg px-4 py-8 text-center text-sm text-kb-muted">
            {transactions.length === 0
              ? '아직 저장된 거래 기록이 없습니다.'
              : '검색 조건에 맞는 거래가 없습니다.'}
          </p>
        ) : (
          <ul className="space-y-3">
            {filtered.map((tx) => (
              <li
                key={tx.id}
                className="flex flex-col gap-3 rounded-xl border border-kb-border bg-kb-bg p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-semibold text-kb-dark">
                    {tx.customerName}{' '}
                    <span className="font-normal text-kb-muted">
                      · {tx.currency}
                    </span>
                  </p>
                  <p className="text-sm tabular-nums text-kb-dark">
                    {tx.amount.toLocaleString('ko-KR')} {tx.currency}
                  </p>
                  {tx.memo ? (
                    <p className="truncate text-sm text-kb-muted">{tx.memo}</p>
                  ) : null}
                  <p className="text-xs text-kb-muted">
                    {new Date(tx.createdAt).toLocaleString('ko-KR')}
                  </p>
                </div>
                <Button
                  variant="danger"
                  className="w-full shrink-0 sm:w-auto"
                  onClick={() => handleDelete(tx.id)}
                >
                  삭제
                </Button>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t border-kb-border pt-4">
          <ExportTransactionsButton transactions={transactions} />
        </div>
      </div>
    </Panel>
  )
}

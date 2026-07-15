import type { Transaction } from '@/entities/transaction'
import { Button } from '@/shared/ui'
import { downloadTransactionsCsv } from '../model/exportCsv'

type ExportTransactionsButtonProps = {
  transactions: Transaction[]
}

/** 거래 기록 CSV 내보내기 버튼 */
export function ExportTransactionsButton({
  transactions,
}: ExportTransactionsButtonProps) {
  function handleExport() {
    downloadTransactionsCsv(transactions)
  }

  return (
    <Button
      variant="secondary"
      className="w-full sm:w-auto"
      onClick={handleExport}
      disabled={transactions.length === 0}
    >
      CSV 내보내기
    </Button>
  )
}

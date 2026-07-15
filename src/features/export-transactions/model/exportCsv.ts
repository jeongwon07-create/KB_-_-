import type { Transaction } from '@/entities/transaction'

const CSV_HEADERS = ['고객명', '통화', '금액', '메모', '날짜'] as const

/** CSV 셀 이스케이프 */
function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`
  }
  return value
}

/**
 * 거래 목록을 CSV 문자열로 변환한다.
 * 컬럼: 고객명, 통화, 금액, 메모, 날짜
 */
export function transactionsToCsv(transactions: Transaction[]): string {
  const rows = transactions.map((tx) => {
    const date = new Date(tx.createdAt).toLocaleString('ko-KR')
    return [
      tx.customerName,
      tx.currency,
      String(tx.amount),
      tx.memo,
      date,
    ]
      .map(escapeCsvCell)
      .join(',')
  })

  return [CSV_HEADERS.join(','), ...rows].join('\n')
}

/** 거래 기록 전체를 CSV 파일로 다운로드한다. */
export function downloadTransactionsCsv(transactions: Transaction[]): void {
  const csv = transactionsToCsv(transactions)
  // Excel 한글 깨짐 방지용 BOM
  const blob = new Blob([`\uFEFF${csv}`], {
    type: 'text/csv;charset=utf-8;',
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = '거래기록.csv'
  anchor.click()
  URL.revokeObjectURL(url)
}

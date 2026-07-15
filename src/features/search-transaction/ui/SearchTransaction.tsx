import { Input, Label } from '@/shared/ui'

type SearchTransactionProps = {
  value: string
  onChange: (value: string) => void
}

/** 거래 기록 검색 입력 */
export function SearchTransaction({ value, onChange }: SearchTransactionProps) {
  return (
    <div>
      <Label htmlFor="searchTx">거래 검색</Label>
      <Input
        id="searchTx"
        type="search"
        placeholder="고객명, 통화, 메모로 검색"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

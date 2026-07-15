/**
 * 원화 금액을 천 단위 콤마 + "원" 형식으로 표시한다.
 * @example formatKRW(1234567) // "1,234,567원"
 */
export function formatKRW(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '0원'
  }
  return `${Math.round(amount).toLocaleString('ko-KR')}원`
}

/**
 * 환율을 소수점 2자리로 표시한다.
 * @example formatRate(1311.375) // "1311.38"
 */
export function formatRate(rate: number): string {
  if (!Number.isFinite(rate)) {
    return '0.00'
  }
  return rate.toFixed(2)
}

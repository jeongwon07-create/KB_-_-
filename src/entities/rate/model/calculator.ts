/** 현찰 거래 구분 (rate 슬라이스 내부용) */
export type RateTradeType = 'buy' | 'sell'

/**
 * 적용환율을 계산한다. (소수점 2자리 반올림)
 * - 살 때: 매매기준율 × (1 + 스프레드율 × (1 - 우대율))
 * - 팔 때: 매매기준율 × (1 - 스프레드율 × (1 - 우대율))
 * @param baseRate 매매기준율
 * @param spread 스프레드율 (예: 0.0175)
 * @param discountRate 우대율 (0~1, 예: 0.5 = 50%)
 * @param type 현찰 살 때 / 팔 때
 */
export function calcAppliedRate(
  baseRate: number,
  spread: number,
  discountRate: number,
  type: RateTradeType,
): number {
  const adjustedSpread = spread * (1 - discountRate)
  const factor =
    type === 'buy' ? 1 + adjustedSpread : 1 - adjustedSpread
  const raw = baseRate * factor
  return Math.round(raw * 100) / 100
}

/**
 * 원화 금액을 계산한다. (정수 반올림)
 * 원화금액 = 반올림(외화금액 ÷ 통화단위 × 적용환율)
 * @param foreignAmount 외화 금액
 * @param appliedRate 적용환율
 * @param unit 통화단위 (JPY=100, 그 외=1)
 */
export function calcKRW(
  foreignAmount: number,
  appliedRate: number,
  unit: number,
): number {
  return Math.round((foreignAmount / unit) * appliedRate)
}

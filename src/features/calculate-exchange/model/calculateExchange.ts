import { calcAppliedRate, calcKRW } from '@/entities/rate'
import type { TradeType } from '@/entities/currency'
import { CURRENCY_CONFIG } from '@/shared/config'
import type { CurrencyCode } from '@/shared/config'

export type ExchangeInput = {
  currency: CurrencyCode
  baseRate: number
  tradeType: TradeType
  /** 우대율 (0~100) */
  discountPercent: number
  foreignAmount: number
  /** 스프레드율 덮어쓰기 (선택, 기본값은 통화 설정) */
  spread?: number
}

export type ExchangeResult = {
  appliedRate: number
  krwAmount: number
}

/**
 * 환전 입력값으로 적용환율과 원화금액을 계산한다.
 */
export function calculateExchange(input: ExchangeInput): ExchangeResult {
  const config = CURRENCY_CONFIG[input.currency]
  const spread = input.spread ?? config.spread
  const discountRate = input.discountPercent / 100

  const appliedRate = calcAppliedRate(
    input.baseRate,
    spread,
    discountRate,
    input.tradeType,
  )
  const krwAmount = calcKRW(input.foreignAmount, appliedRate, config.unit)

  return { appliedRate, krwAmount }
}

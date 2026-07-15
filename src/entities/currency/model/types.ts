import type { CurrencyCode } from '@/shared/config'

/** 통화 코드 (shared config 와 동일) */
export type Currency = CurrencyCode

/** 현찰 거래 구분 */
export type TradeType = 'buy' | 'sell'

export const TRADE_TYPE_LABELS: Record<TradeType, string> = {
  buy: '현찰 살 때',
  sell: '현찰 팔 때',
}

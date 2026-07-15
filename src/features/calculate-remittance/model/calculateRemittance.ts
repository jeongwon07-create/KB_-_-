import { calcRemittanceCost } from '@/entities/rate'
import type { CurrencyCode } from '@/shared/config'

export type RemittanceInput = {
  currency: CurrencyCode
  baseRate: number
  /** 우대율 (0~100) */
  discountPercent: number
  foreignAmount: number
}

export type RemittanceResult = {
  appliedRate: number
  principalKrw: number
  remittanceFee: number
  cableFee: number
  totalKrw: number
}

/** 해외송금 입력값으로 비용을 계산한다. */
export function calculateRemittance(input: RemittanceInput): RemittanceResult {
  return calcRemittanceCost({
    currency: input.currency,
    baseRate: input.baseRate,
    discountRate: input.discountPercent / 100,
    foreignAmount: input.foreignAmount,
  })
}

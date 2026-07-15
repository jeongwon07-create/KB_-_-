import {
  CABLE_FEE_KRW,
  REMITTANCE_FEE_TIERS,
  TELEGRAPHIC_SPREAD,
  type CurrencyCode,
} from '@/shared/config'
import { calcAppliedRate } from './calculator'

/**
 * 송금수수료를 외화 금액 구간으로 산정한다.
 * ~500: 5,000원
 * 500초과~2,000: 10,000원
 * 2,000초과~5,000: 15,000원
 * 5,000초과~20,000: 20,000원
 * 20,000초과: 25,000원
 */
export function calcRemittanceFee(foreignAmount: number): number {
  for (const tier of REMITTANCE_FEE_TIERS) {
    if (foreignAmount <= tier.maxInclusive) {
      return tier.fee
    }
  }
  return REMITTANCE_FEE_TIERS[REMITTANCE_FEE_TIERS.length - 1].fee
}

/**
 * 원화환산 송금원금 = 반올림(송금금액 × 적용환율)
 * (환전과 달리 통화단위로 나누지 않는다)
 */
export function calcRemittancePrincipal(
  foreignAmount: number,
  appliedRate: number,
): number {
  return Math.round(foreignAmount * appliedRate)
}

export type RemittanceCalcInput = {
  currency: CurrencyCode
  baseRate: number
  /** 우대율 (0~1) */
  discountRate: number
  foreignAmount: number
}

export type RemittanceCalcResult = {
  /** 전신환매도 적용환율 */
  appliedRate: number
  /** 원화환산 송금원금 */
  principalKrw: number
  /** 송금수수료 */
  remittanceFee: number
  /** 전신료 */
  cableFee: number
  /** 총 출금액 */
  totalKrw: number
}

/**
 * 해외송금 비용을 계산한다.
 * - 적용환율 = 매매기준율 × (1 + 스프레드율 × (1 - 우대율)), 소수점 2자리 반올림
 * - 스프레드율 1.0% (전신환)
 * - 총 출금액 = 송금원금 + 송금수수료 + 전신료
 */
export function calcRemittanceCost(
  input: RemittanceCalcInput,
): RemittanceCalcResult {
  const appliedRate = calcAppliedRate(
    input.baseRate,
    TELEGRAPHIC_SPREAD,
    input.discountRate,
    'buy',
  )
  const principalKrw = calcRemittancePrincipal(
    input.foreignAmount,
    appliedRate,
  )
  const remittanceFee = calcRemittanceFee(input.foreignAmount)
  const cableFee = CABLE_FEE_KRW
  const totalKrw = principalKrw + remittanceFee + cableFee

  return {
    appliedRate,
    principalKrw,
    remittanceFee,
    cableFee,
    totalKrw,
  }
}

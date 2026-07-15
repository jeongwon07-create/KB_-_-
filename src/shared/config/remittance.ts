/** 전신환(TT) 스프레드율 1.0% */
export const TELEGRAPHIC_SPREAD = 0.01

/** 전신료 (건당) */
export const CABLE_FEE_KRW = 8000

/** 송금수수료 구간 (외화 금액 기준, 상한 포함) */
export const REMITTANCE_FEE_TIERS = [
  { maxInclusive: 500, fee: 5000 },
  { maxInclusive: 2000, fee: 10000 },
  { maxInclusive: 5000, fee: 15000 },
  { maxInclusive: 20000, fee: 20000 },
  { maxInclusive: Infinity, fee: 25000 },
] as const

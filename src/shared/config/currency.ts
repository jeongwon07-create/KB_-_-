/** 통화별 스프레드율·단위 기본 설정 */
export type CurrencyCode = 'USD' | 'JPY' | 'EUR' | 'CNY'

export type CurrencyConfig = {
  /** 표시 이름 */
  label: string
  /** 스프레드율 (예: 0.0175 = 1.75%) */
  spread: number
  /** 고시 통화 단위 (JPY는 100, 나머지는 1) */
  unit: number
}

/** 기본 스프레드율 1.75% */
export const DEFAULT_SPREAD = 0.0175

export const CURRENCY_CONFIG: Record<CurrencyCode, CurrencyConfig> = {
  USD: { label: '미국 달러 (USD)', spread: DEFAULT_SPREAD, unit: 1 },
  JPY: { label: '일본 엔 (JPY)', spread: DEFAULT_SPREAD, unit: 100 },
  EUR: { label: '유럽 유로 (EUR)', spread: DEFAULT_SPREAD, unit: 1 },
  CNY: { label: '중국 위안 (CNY)', spread: DEFAULT_SPREAD, unit: 1 },
}

export const CURRENCY_OPTIONS = Object.keys(CURRENCY_CONFIG) as CurrencyCode[]

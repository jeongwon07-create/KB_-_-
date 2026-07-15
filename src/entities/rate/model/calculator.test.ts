import { describe, expect, it } from 'vitest'
import { calcAppliedRate, calcKRW } from './calculator'

describe('calcAppliedRate', () => {
  it('USD 현찰 살 때: 매매기준율 1540, 스프레드 1.75%, 우대율 0% → 1566.95', () => {
    expect(calcAppliedRate(1540, 0.0175, 0, 'buy')).toBe(1566.95)
  })

  it('USD 현찰 살 때: 매매기준율 1540, 스프레드 1.75%, 우대율 80% → 1545.39', () => {
    expect(calcAppliedRate(1540, 0.0175, 0.8, 'buy')).toBe(1545.39)
  })

  it('USD 현찰 팔 때: 매매기준율 1540, 스프레드 1.75%, 우대율 0% → 1513.05', () => {
    expect(calcAppliedRate(1540, 0.0175, 0, 'sell')).toBe(1513.05)
  })

  it('우대율 100%이면 적용환율이 매매기준율과 같다', () => {
    expect(calcAppliedRate(1540, 0.0175, 1, 'buy')).toBe(1540)
    expect(calcAppliedRate(1540, 0.0175, 1, 'sell')).toBe(1540)
    expect(calcAppliedRate(1300, 0.0175, 1, 'buy')).toBe(1300)
  })

  it('USD 현찰 살 때 회귀: 매매기준율 1300, 스프레드 1.75%, 우대율 50%', () => {
    // 1300 × (1 + 0.0175 × 0.5) = 1300 × 1.00875 = 1311.375 → 1311.38
    expect(calcAppliedRate(1300, 0.0175, 0.5, 'buy')).toBe(1311.38)
  })
})

describe('calcKRW', () => {
  it('JPY 현찰 살 때: 매매기준율 980, 스프레드 1.75%, 우대율 0%, ¥100,000 → 997,150원', () => {
    const appliedRate = calcAppliedRate(980, 0.0175, 0, 'buy')
    expect(appliedRate).toBe(997.15)
    expect(calcKRW(100_000, appliedRate, 100)).toBe(997_150)
  })

  it('USD 현찰 살 때 회귀: 매매기준율 1300, 우대율 50%, $500', () => {
    const appliedRate = calcAppliedRate(1300, 0.0175, 0.5, 'buy')
    expect(calcKRW(500, appliedRate, 1)).toBe(655_690)
  })

  it('JPY 현찰 살 때 회귀: 매매기준율 900, 우대율 0%, ¥100,000', () => {
    const appliedRate = calcAppliedRate(900, 0.0175, 0, 'buy')
    // 900 × 1.0175 = 915.75 → 100000/100 × 915.75 = 915,750
    expect(calcKRW(100_000, appliedRate, 100)).toBe(915_750)
  })
})

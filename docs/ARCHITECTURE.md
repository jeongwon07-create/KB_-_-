# 🏗️ ARCHITECTURE.md
## KB 외환 창구 도우미 — 아키텍처 설계 문서

---

## 1. 아키텍처 선택: FSD (Feature-Sliced Design)

### 선택 이유
- 기능이 늘어나도 레이어별로 역할이 명확하게 분리되어 유지보수가 쉬움
- 의존 방향이 한 방향으로 고정되어 코드가 복잡해지지 않음
- 팀원이 새로 합류해도 어느 파일이 어느 레이어에 있어야 하는지 명확함

---

## 2. 레이어 구조 및 역할

```
app (최상위)
 └── pages
      └── widgets
           └── features
                └── entities
                     └── shared (최하위)
```

| 레이어 | 역할 | 이 프로젝트에서의 예시 |
|---|---|---|
| app | 전역 설정, 진입점 조립 | App.tsx, 전역 스타일 |
| pages | 라우트 단위 화면 | pages/dashboard |
| widgets | 페이지를 구성하는 독립 UI 블록 | exchange-panel, transaction-history-panel |
| features | 사용자 행동(시나리오) 단위 | calculate-exchange, add-transaction, search-transaction |
| entities | 비즈니스 엔티티 + 도메인 로직 | currency, rate, transaction |
| shared | 어디서나 쓰는 공용 코드 | lib, ui, config, api |

---

## 3. 의존 방향 규칙 (핵심!)

### 규칙 ① — 단방향 의존
- **상위 레이어는 자기보다 아래 레이어만 import 할 수 있다**
- 역방향(하위 → 상위) import 절대 금지
- 같은 레이어의 다른 슬라이스 간 import 금지

```
✅ 허용:
  widgets → features (아래 레이어)
  features → entities (아래 레이어)
  entities → shared (아래 레이어)

❌ 금지:
  entities → features (역방향)
  shared → entities (역방향)
  features/calculate-exchange → features/add-transaction (같은 레이어)
```

### 규칙 ② — 공개 API (index.ts)
- 각 슬라이스는 반드시 `index.ts` 를 통해서만 외부에 노출한다
- 슬라이스 내부 파일을 깊은 경로로 직접 import 하지 않는다

```
✅ 허용:
  import { calculateExchangeRate } from '@/entities/rate'

❌ 금지:
  import { calculateExchangeRate } from '@/entities/rate/model/calculator'
```

---

## 4. 슬라이스 상세 설계

### shared/config — 통화 설정
```typescript
// 통화별 스프레드율·단위 기본값
USD: { spread: 0.0175, unit: 1 }
JPY: { spread: 0.0175, unit: 100 }  // 100엔당 고시
EUR: { spread: 0.0175, unit: 1 }
CNY: { spread: 0.0175, unit: 1 }
```

### shared/lib — 공용 유틸
- `formatKRW(amount: number): string` — 천 단위 콤마 + "원"
- `formatRate(rate: number): string` — 소수점 2자리

### entities/rate — 환율 계산 순수 함수
```typescript
// 적용환율 계산
calcAppliedRate(baseRate, spread, discountRate, type: 'buy'|'sell'): number

// 원화 금액 계산
calcKRW(foreignAmount, appliedRate, unit): number
```

### entities/currency — 통화 모델
```typescript
type Currency = 'USD' | 'JPY' | 'EUR' | 'CNY'
type TradeType = 'buy' | 'sell'
```

### entities/transaction — 거래 기록 모델
```typescript
type Transaction = {
  id: string
  customerName: string
  currency: Currency
  amount: number
  memo: string
  createdAt: string
}
```

---

## 5. 데이터 흐름

```
사용자 입력
    ↓
features/calculate-exchange
    ↓ (계산 요청)
entities/rate (순수 함수)
    ↓ (결과 반환)
widgets/exchange-panel (화면 표시)
    ↓
pages/dashboard (조립)
```

---

## 6. localStorage 저장 구조

```
Key: 'fx-transactions'
Value: JSON.stringify(Transaction[])
```

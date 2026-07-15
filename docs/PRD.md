# 📄 PRD (요구사항 정의서)
## KB 외환 창구 도우미 (KB_이름_외환도우미)

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 프로젝트명 | KB 외환 창구 도우미 |
| 목적 | 은행 외환 창구 직원의 반복 업무(환전 계산, 거래 기록 관리)를 줄여주는 웹 도구 |
| 개발 방식 | Cursor AI와 협업하여 FSD 아키텍처 기반으로 구현 |
| 기술 스택 | React 19 + TypeScript + Vite + TailwindCSS |

---

## 2. 사용자 시나리오

**시나리오 1 — 환전 계산**
> 고객이 "달러 500불을 사고 싶어요. 우대율 50% 적용하면 얼마예요?" 라고 물어봤을 때,
> 담당자가 즉시 적용환율과 고객이 지불할 원화 금액을 확인할 수 있다.

**시나리오 2 — 거래 기록 관리**
> 고객 환전 거래 내용을 메모로 저장해두고, 나중에 고객명이나 통화로 검색해서 빠르게 찾아볼 수 있다.
> 브라우저를 닫아도 기록이 유지된다.

---

## 3. 기능 요구사항

### 3-1. 환전 계산기 (필수)

| 기능 | 설명 |
|---|---|
| 통화 선택 | USD / JPY / EUR / CNY 등 선택 |
| 매매기준율 입력 | 직접 입력 |
| 거래 구분 | 현찰 살 때 / 현찰 팔 때 선택 |
| 우대율 입력 | 0~100% 입력 |
| 금액 입력 | 외화 금액 입력 |
| 적용환율 출력 | 소수점 2자리로 표시 |
| 원화 금액 출력 | 정수(원), 천 단위 콤마 + "원" 표시 |
| JPY 처리 | 100엔당 고시환율 기준으로 계산 |
| 예외 처리 | 빈 값 / 0 / 음수 입력 시 안내 메시지 표시 |

**환전 계산 공식:**
- 적용환율 (현찰 살 때) = 매매기준율 × (1 + 스프레드율 × (1 - 우대율))
- 적용환율 (현찰 팔 때) = 매매기준율 × (1 - 스프레드율 × (1 - 우대율))
- 원화 금액 = 반올림(외화금액 ÷ 통화단위 × 적용환율)

### 3-2. 거래 기록 관리 (필수)

| 기능 | 설명 |
|---|---|
| 추가 | 고객명 / 통화 / 금액 / 메모 입력 후 추가 |
| 삭제 | 개별 거래 기록 삭제 |
| 검색 | 고객명·통화·메모 키워드로 실시간 필터링 |
| 저장 | 브라우저 localStorage에 저장 (새로고침 후에도 유지) |
| 예외 처리 | 빈 내용 추가 시 저장 안 됨 |

---

## 4. 기술 요구사항

| 항목 | 내용 |
|---|---|
| 프레임워크 | React 19 |
| 언어 | TypeScript |
| 빌드 도구 | Vite |
| 스타일링 | TailwindCSS |
| 상태 관리 | useState / useReducer |
| 데이터 저장 | 브라우저 localStorage |
| 아키텍처 | FSD (Feature-Sliced Design) |
| 계산 로직 | entities/rate, shared/lib 에 순수 함수로 분리 |

---

## 5. 아키텍처 요구사항

FSD(Feature-Sliced Design) 구조를 적용합니다.

| 레이어 | 역할 | 예시 |
|---|---|---|
| app | 전역 설정·진입 조립 | App.tsx, 테마 설정 |
| pages | 라우트 단위 화면 | dashboard |
| widgets | 페이지를 구성하는 독립 UI 블록 | exchange-panel, transaction-history-panel |
| features | 사용자 행동 단위 | calculate-exchange, add-transaction, search-transaction |
| entities | 비즈니스 엔티티 | currency, rate, transaction |
| shared | 공용 유틸·컴포넌트 | lib, ui, config, api |

**의존 방향 규칙:** 상위 레이어는 자기보다 아래 레이어만 import 가능. 역방향 금지.

---

## 6. 제약 조건

- Cursor Pro 플랜 기준 (Claude Sonnet 4.6 모델 활용)
- 별도 백엔드 서버 없음 (localStorage 사용)
- 모든 UI 텍스트와 주석은 한국어로 작성
- 환율·계산 로직은 UI와 분리된 순수 함수로 작성

---

## 7. 폴더 구조

```
KB_이름_외환도우미/
├── README.md
├── .cursor/
│   ├── mcp.json
│   └── rules/
│       ├── 00-architecture.mdc
│       ├── 10-domain-fx.mdc
│       ├── 20-ui.mdc
│       └── 30-testing.mdc
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── WORKFLOW.md
│   └── prompts.md
└── src/
    ├── app/
    ├── pages/
    ├── widgets/
    ├── features/
    ├── entities/
    └── shared/
```

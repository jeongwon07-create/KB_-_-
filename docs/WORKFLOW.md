# 🔄 WORKFLOW.md
## KB 외환 창구 도우미 — 팀 표준 작업 흐름

---

## 1. 개요

이 문서는 Cursor AI와 함께 일하는 표준 작업 흐름을 정의합니다.
팀원 누구나 이 흐름을 따르면 일관된 품질의 코드를 만들 수 있습니다.

---

## 2. 전체 파이프라인

```
1. 기획 (PRD)
    ↓
2. 아키텍처 설계 (ARCHITECTURE)
    ↓
3. 표준 Rules 작성 (.cursor/rules/)
    ↓
4. 도메인/공용 구현 (entities + shared)
    ↓
5. 기능 조립 (features → widgets → pages)
    ↓
6. 코드리뷰 (CodeRabbit PR 리뷰)
    ↓
7. 배포 (Vercel)
```

---

## 3. 단계별 상세 가이드

### STEP 1. 기획 (PRD 작성)
- **도구:** Claude AI (무료) 또는 Cursor Ask 모드
- **산출물:** `docs/PRD.md`
- **포인트:** Cursor 요청 횟수를 아끼기 위해 기획 단계는 무료 AI를 활용

### STEP 2. 아키텍처 설계
- **도구:** Claude AI 또는 Cursor Ask 모드
- **산출물:** `docs/ARCHITECTURE.md`
- **포인트:** 레이어/슬라이스 목록과 의존 규칙을 먼저 확정한 뒤 코드 작성 시작

### STEP 3. 표준 Rules 작성
- **도구:** 직접 작성 또는 Cursor Chat
- **산출물:** `.cursor/rules/*.mdc` (4개)
- **포인트:** alwaysApply 와 globs 를 구분하여 Context를 레이어별로 좁힘

| 파일 | 적용 범위 | 역할 |
|---|---|---|
| 00-architecture.mdc | alwaysApply | FSD 의존 방향 규칙 |
| 10-domain-fx.mdc | entities/**, shared/lib/** | 환율 계산 규칙 |
| 20-ui.mdc | widgets/**, features/**, shared/ui/** | 컴포넌트 규칙 |
| 30-testing.mdc | **/*.test.ts | 테스트 규칙 |

### STEP 4. 도메인/공용 구현 (하위 레이어부터!)
- **도구:** Cursor Agent 모드
- **순서:** shared → entities 순서로 구현 (하위부터 쌓기)
- **포인트:** 계산 로직은 반드시 순수 함수로 작성, UI 코드와 절대 섞지 않음

**Cursor 프롬프트 예시:**
```
shared/lib 와 entities/rate 를 먼저 구현해줘.
환율 계산 순수 함수를 작성하고, 00-architecture.mdc 규칙을 따라줘. use context7
```

### STEP 5. 기능 조립 (상위 레이어로 쌓기)
- **순서:** features → widgets → pages → app
- **포인트:** 각 레이어 완성 후 npm run dev 로 동작 확인

**Cursor 프롬프트 예시:**
```
features/calculate-exchange 를 구현해줘.
entities/rate 의 순수 함수를 사용하고, 00-architecture.mdc 의존 규칙을 따라줘.
```

### STEP 6. 코드리뷰 (CodeRabbit)
- GitHub에 기능 단위로 PR 생성
- CodeRabbit 자동 리뷰 확인
- 리뷰 내용 반영 후 머지

### STEP 7. 배포 (Vercel)
```bash
npm run build
# Vercel 대시보드에서 배포 또는 vercel CLI 사용
```

---

## 4. Cursor 활용 규칙

| 상황 | 도구 | 이유 |
|---|---|---|
| 기획·개념 질문 | Claude AI (무료) | Cursor 요청 횟수 절약 |
| 라이브러리 문법 확인 | context7 MCP | 최신 공식 문서 참조 |
| 다파일 코드 생성 | Cursor Agent 모드 | 여러 파일 한 번에 처리 |
| 계획 수립 | Cursor Ask 모드 | 코드 수정 없이 상의만 |
| 코드 생성·수정 | Cursor Agent 모드 | 실제 파일 변경 |

---

## 5. 프롬프트 작성 원칙

1. **레이어 명시:** 어느 레이어/슬라이스에 작성할지 항상 명시
2. **Rules 상기:** 프롬프트에 `00-architecture.mdc 규칙을 따라줘` 추가
3. **context7 활용:** React/Tailwind 최신 문법이 필요할 때 `use context7` 추가
4. **한 번에 묶기:** 관련 파일은 한 번의 프롬프트로 요청 (요청 횟수 절약)
5. **검증 분리:** 코드 생성과 결과 검증은 별도로 진행

---

## 6. 주요 프롬프트 기록

작업 중 사용한 주요 프롬프트는 `docs/prompts.md` 에 기록합니다.

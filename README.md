# KB 외환 창구 도우미

은행 외환 창구 직원을 위한 환전·해외송금 계산 및 거래 기록 관리 웹앱입니다.

## 기술 스택

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- FSD (Feature-Sliced Design)
- Vitest
- localStorage (거래 기록·테마 저장)

## 주요 기능

- 환전 계산기 (현찰 살 때 / 팔 때, 우대율 적용)
- 해외송금 비용 계산기 (전신환 스프레드·송금수수료·전신료)
- 거래 기록 추가·삭제·검색·CSV 내보내기
- 다크모드 / 라이트모드 (선택 값 유지)

## 로컬 실행

```bash
# 의존성 설치
npm install

# 개발 서버
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

브라우저에서 `http://localhost:5173` 으로 접속합니다.

## 테스트

환율 계산 순수 함수는 Vitest로 검증합니다.

```bash
# 감시 모드
npm run test

# 한 번만 실행 (CI용)
npm run test:run
```

테스트 위치: `src/entities/rate/model/calculator.test.ts`

## Vercel 배포

이 프로젝트는 Vite SPA이며 `vercel.json`에 빌드·출력 경로와 SPA rewrite가 설정되어 있습니다.

### 방법 1 — Vercel 대시보드

1. [Vercel](https://vercel.com)에 로그인합니다.
2. **Add New… → Project**에서 이 Git 저장소를 import 합니다.
3. Framework Preset이 **Vite**인지 확인합니다.
4. Build Command: `npm run build` / Output Directory: `dist` (vercel.json과 동일)
5. **Deploy**를 클릭합니다.

### 방법 2 — Vercel CLI

```bash
# Vercel CLI 설치 (최초 1회)
npm install -g vercel

# 로그인
vercel login

# 미리보기 배포
vercel

# 프로덕션 배포
vercel --prod
```

배포 후에도 새로고침·직접 URL 접근이 동작하도록 `vercel.json`의 rewrite가 모든 경로를 `index.html`로 전달합니다.

## 폴더 구조 (FSD)

```
src/
  app/           # 앱 진입·조립
  pages/         # 대시보드 페이지
  widgets/       # 환전 패널, 거래 기록 패널
  features/      # 환전·송금·거래·테마·CSV
  entities/      # currency, rate, transaction
  shared/        # config, lib, ui
```

import { THEME_STORAGE_KEY } from '@/shared/config'

export type ThemeMode = 'light' | 'dark'

/** localStorage 에서 테마를 읽는다. 없거나 잘못된 값이면 light */
export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY)
    if (raw === 'dark' || raw === 'light') {
      return raw
    }
  } catch {
    // localStorage 접근 실패 시 기본값
  }
  return 'light'
}

/** 테마를 localStorage 에 저장한다. */
export function saveTheme(theme: ThemeMode): void {
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

/** html 루트에 dark 클래스를 적용/제거한다. */
export function applyTheme(theme: ThemeMode): void {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

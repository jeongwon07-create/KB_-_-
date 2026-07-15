import { useEffect, useState } from 'react'
import {
  applyTheme,
  loadTheme,
  saveTheme,
  type ThemeMode,
} from '@/shared/lib'
import { Button } from '@/shared/ui'

/** 다크/라이트 모드 전환 버튼 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>('light')

  useEffect(() => {
    const initial = loadTheme()
    setTheme(initial)
    applyTheme(initial)
  }, [])

  function handleToggle() {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    saveTheme(next)
    applyTheme(next)
  }

  const isDark = theme === 'dark'

  return (
    <Button
      variant="secondary"
      className="border-white/20 bg-white/10 text-white hover:bg-white/20"
      onClick={handleToggle}
      aria-label={isDark ? '라이트모드로 전환' : '다크모드로 전환'}
    >
      {isDark ? '라이트모드' : '다크모드'}
    </Button>
  )
}

'use client'

import type { ActiveTheme, Theme } from './ThemeContext'
import type { ReactNode } from 'react'

import { THEME_STORAGE_KEY } from '@/constants'
import { getCookie, setCookie, usePreferredColorScheme } from '@siberiacancode/reactuse'
import { useLayoutEffect, useMemo, useState } from 'react'

import { ThemeContext } from './ThemeContext'
import { getSystemTheme } from './utils'

const getTheme = (theme: Theme): 'dark' | 'light' => {
  if (theme === 'system') return getSystemTheme()
  return theme
}

const getInitialTheme = (): Theme => {
  if (typeof document === 'undefined') return 'system'
  return (getCookie(THEME_STORAGE_KEY) as Theme | undefined) ?? 'system'
}

export interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const colorScheme = usePreferredColorScheme()

  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  const activeTheme: ActiveTheme = useMemo(() => getTheme(theme), [theme, colorScheme])

  useLayoutEffect(() => {
    const root = document.documentElement

    setCookie(THEME_STORAGE_KEY, theme, { path: '/' })

    root.classList.remove('light', 'dark')
    root.classList.add(activeTheme)
  }, [theme, activeTheme])

  const animate = async (x: number, y: number, theme: Theme) => {
    if (!document.startViewTransition) {
      setTheme(theme)
      return
    }

    const radius = Math.hypot(window.innerWidth, window.innerHeight)

    await document.startViewTransition(() => {
      setTheme(theme)
    }).ready

    document.documentElement.animate(
      {
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
      },
      {
        duration: 700,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)'
      }
    )
  }

  const value = useMemo(
    () => ({ theme, value: activeTheme, set: setTheme, animate }),
    [theme, activeTheme]
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
